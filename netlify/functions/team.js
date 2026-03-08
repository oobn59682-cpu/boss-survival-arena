let getStore = null;
try {
  ({ getStore } = require('@netlify/blobs'));
} catch (_error) {
  getStore = null;
}

const STORE_NAME = 'boss-survival-arena';
const ROOM_PREFIX = 'team-room-';
const TEAM_MAX_PLAYERS = 4;
const ROOM_CODE_LENGTH = 6;
const PLAYER_STALE_MS = 20000;
const MEMORY_STORE_KEY = '__BOSS_SURVIVAL_TEAM_ROOMS__';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
};

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json; charset=utf-8'
    },
    body: JSON.stringify(body)
  };
}

function nowIso() {
  return new Date().toISOString();
}

function nowMs() {
  return Date.now();
}

function sanitizeRoomId(value) {
  return String(value || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, ROOM_CODE_LENGTH);
}

function randomRoomId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < ROOM_CODE_LENGTH; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function randomPlayerId() {
  return `p_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 6)}`;
}

function randomRunSeed() {
  return Math.floor(Math.random() * 2147483646) + 1;
}

function sanitizePlayerName(value) {
  return String(value || 'Player').trim().slice(0, 20) || 'Player';
}

function sanitizeClass(value, fallback = 'unknown') {
  return String(value || fallback).trim().slice(0, 24) || fallback;
}

function normalizeSnapshot(input = {}) {
  const safe = {
    x: Number(input.x || 0),
    y: Number(input.y || 0),
    hp: Number(input.hp || 0),
    maxHp: Number(input.maxHp || 1),
    facingX: Number(input.facingX || 1),
    facingY: Number(input.facingY || 0),
    attacking: !!input.attacking,
    dashing: !!input.dashing,
    special: !!input.special,
    shift: !!input.shift,
    devGodMode: !!input.devGodMode,
    devBossFormActive: !!input.devBossFormActive,
    devAnimalFormActive: !!input.devAnimalFormActive,
    devBossFormTypeId: sanitizeClass(input.devBossFormTypeId || '', ''),
    devAnimalFormId: sanitizeClass(input.devAnimalFormId || '', ''),
    evolvedId: sanitizeClass(input.evolvedId || '', ''),
    classId: sanitizeClass(input.classId || 'unknown', 'unknown'),
    className: sanitizeClass(input.className || 'Unknown', 'Unknown'),
    attackCounter: Math.max(0, Math.floor(Number(input.attackCounter || 0))),
    dashCounter: Math.max(0, Math.floor(Number(input.dashCounter || 0))),
    specialCounter: Math.max(0, Math.floor(Number(input.specialCounter || 0))),
    shiftCounter: Math.max(0, Math.floor(Number(input.shiftCounter || 0))),
    runTime: Math.max(0, Number(input.runTime || 0))
  };
  if (!Number.isFinite(safe.x)) safe.x = 0;
  if (!Number.isFinite(safe.y)) safe.y = 0;
  if (!Number.isFinite(safe.hp)) safe.hp = 0;
  if (!Number.isFinite(safe.maxHp) || safe.maxHp <= 0) safe.maxHp = 1;
  if (!Number.isFinite(safe.facingX)) safe.facingX = 1;
  if (!Number.isFinite(safe.facingY)) safe.facingY = 0;
  if (!Number.isFinite(safe.runTime)) safe.runTime = 0;
  return safe;
}

function normalizeRun(input = {}) {
  const seedNum = Number(input.seed || 0);
  return {
    active: !!input.active,
    startedAt: input.startedAt || null,
    seed: Number.isFinite(seedNum) && seedNum > 0 ? Math.floor(seedNum) : 0,
    startedBy: String(input.startedBy || '').trim()
  };
}

function normalizeRoom(roomId, input = {}) {
  return {
    id: sanitizeRoomId(roomId),
    createdAt: input.createdAt || nowIso(),
    updatedAt: input.updatedAt || nowIso(),
    leaderId: String(input.leaderId || '').trim(),
    run: normalizeRun(input.run || {}),
    players: typeof input.players === 'object' && input.players
      ? input.players
      : {}
  };
}

function pickLeaderId(players = {}, fallback = '') {
  const entries = Object.entries(players);
  if (!entries.length) return '';
  entries.sort((a, b) => {
    const at = new Date(a[1].joinedAt || 0).getTime();
    const bt = new Date(b[1].joinedAt || 0).getTime();
    return at - bt;
  });
  return entries[0][0] || fallback || '';
}

function cleanStalePlayers(room, currentMs = nowMs()) {
  const cleaned = normalizeRoom(room.id, room);
  const nextPlayers = {};
  Object.entries(cleaned.players).forEach(([playerId, player]) => {
    const updatedAt = new Date(player.updatedAt || 0).getTime();
    if (!Number.isFinite(updatedAt)) return;
    if (currentMs - updatedAt > PLAYER_STALE_MS) return;
    nextPlayers[playerId] = player;
  });
  cleaned.players = nextPlayers;
  if (!cleaned.leaderId || !cleaned.players[cleaned.leaderId]) {
    cleaned.leaderId = pickLeaderId(cleaned.players, cleaned.leaderId);
  }
  cleaned.updatedAt = nowIso();
  return cleaned;
}

function publicPlayer(playerId, player, leaderId = '') {
  return {
    id: playerId,
    name: sanitizePlayerName(player.name),
    classId: sanitizeClass(player.classId || 'unknown', 'unknown'),
    className: sanitizeClass(player.className || 'Unknown', 'Unknown'),
    updatedAt: player.updatedAt || nowIso(),
    isLeader: playerId === leaderId,
    snapshot: normalizeSnapshot(player.snapshot || {})
  };
}

function roomPlayersList(room, excludePlayerId = '') {
  const out = [];
  Object.entries(room.players || {}).forEach(([id, entry]) => {
    if (excludePlayerId && id === excludePlayerId) return;
    out.push(publicPlayer(id, entry, room.leaderId));
  });
  return out;
}

async function loadRoom(store, roomId) {
  if (!store) {
    const bucket = globalThis[MEMORY_STORE_KEY] || {};
    const raw = bucket[roomId];
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      return normalizeRoom(roomId, parsed);
    } catch (_error) {
      return null;
    }
  }
  try {
    const raw = await store.get(`${ROOM_PREFIX}${roomId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return normalizeRoom(roomId, parsed);
  } catch (_error) {
    return null;
  }
}

async function saveRoom(store, room) {
  const normalized = normalizeRoom(room.id, room);
  if (!store) {
    if (!globalThis[MEMORY_STORE_KEY]) {
      globalThis[MEMORY_STORE_KEY] = {};
    }
    globalThis[MEMORY_STORE_KEY][normalized.id] = JSON.stringify(normalized);
    return normalized;
  }
  await store.set(`${ROOM_PREFIX}${normalized.id}`, JSON.stringify(normalized));
  return normalized;
}

async function deleteRoom(store, roomId) {
  if (!store) {
    if (globalThis[MEMORY_STORE_KEY]) {
      delete globalThis[MEMORY_STORE_KEY][roomId];
    }
    return;
  }
  await store.delete(`${ROOM_PREFIX}${roomId}`);
}

function makePlayerEntry(payload = {}) {
  return {
    name: sanitizePlayerName(payload.name),
    classId: sanitizeClass(payload.classId || 'unknown', 'unknown'),
    className: sanitizeClass(payload.className || 'Unknown', 'Unknown'),
    joinedAt: nowIso(),
    updatedAt: nowIso(),
    snapshot: normalizeSnapshot(payload.snapshot || {})
  };
}

async function findOpenRoomId(store) {
  for (let i = 0; i < 12; i += 1) {
    const candidate = randomRoomId();
    const existing = await loadRoom(store, candidate);
    if (!existing) return candidate;
    const cleaned = cleanStalePlayers(existing);
    if (!Object.keys(cleaned.players).length) return candidate;
  }
  return randomRoomId();
}

function roomResponse(room, playerId = '', includeSelf = false) {
  return {
    ok: true,
    roomId: room.id,
    playerId: includeSelf ? playerId : undefined,
    leaderId: room.leaderId || '',
    isLeader: !!(playerId && room.leaderId && playerId === room.leaderId),
    run: normalizeRun(room.run || {}),
    maxPlayers: TEAM_MAX_PLAYERS,
    players: roomPlayersList(room, includeSelf ? playerId : '')
  };
}

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: CORS_HEADERS,
      body: ''
    };
  }

  let store = null;
  if (typeof getStore === 'function') {
    try {
      store = getStore(STORE_NAME);
    } catch (_error) {
      store = null;
    }
  }

  try {
    if (event.httpMethod === 'GET') {
      const roomId = sanitizeRoomId(event.queryStringParameters && event.queryStringParameters.roomId);
      if (!roomId) return json(400, { error: 'Missing roomId query parameter.' });
      const room = await loadRoom(store, roomId);
      if (!room) return json(404, { error: 'Room not found.' });
      const cleaned = cleanStalePlayers(room);
      await saveRoom(store, cleaned);
      return json(200, roomResponse(cleaned));
    }

    if (event.httpMethod !== 'POST') {
      return json(405, { error: 'Method not allowed.' });
    }

    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch (_error) {
      return json(400, { error: 'Invalid JSON body.' });
    }

    const action = String(body.action || '').trim().toLowerCase();
    if (!action) return json(400, { error: 'Missing action.' });

    if (action === 'create') {
      const requested = sanitizeRoomId(body.roomId);
      const roomId = requested || (await findOpenRoomId(store));
      const existing = await loadRoom(store, roomId);
      if (existing) {
        const cleaned = cleanStalePlayers(existing);
        if (Object.keys(cleaned.players).length > 0) {
          return json(409, { error: 'Code already in use. Try another.' });
        }
      }

      const playerId = randomPlayerId();
      const room = normalizeRoom(roomId, {
        id: roomId,
        createdAt: nowIso(),
        updatedAt: nowIso(),
        leaderId: playerId,
        run: {
          active: false,
          startedAt: null,
          seed: 0,
          startedBy: ''
        },
        players: {
          [playerId]: makePlayerEntry(body)
        }
      });
      const saved = await saveRoom(store, room);
      return json(201, roomResponse(saved, playerId, true));
    }

    if (action === 'join') {
      const roomId = sanitizeRoomId(body.roomId);
      if (!roomId) return json(400, { error: 'Missing roomId.' });
      const room = await loadRoom(store, roomId);
      if (!room) return json(404, { error: 'Room not found.' });
      const cleaned = cleanStalePlayers(room);
      if (cleaned.run && cleaned.run.active) {
        return json(409, { error: 'Run already started. Wait for next run.' });
      }
      if (Object.keys(cleaned.players).length >= TEAM_MAX_PLAYERS) {
        return json(409, { error: 'Team is full.' });
      }
      const playerId = randomPlayerId();
      cleaned.players[playerId] = makePlayerEntry(body);
      cleaned.updatedAt = nowIso();
      const saved = await saveRoom(store, cleaned);
      return json(200, roomResponse(saved, playerId, true));
    }

    if (action === 'sync') {
      const roomId = sanitizeRoomId(body.roomId);
      const playerId = String(body.playerId || '').trim();
      if (!roomId || !playerId) return json(400, { error: 'Missing roomId or playerId.' });
      const room = await loadRoom(store, roomId);
      if (!room) return json(404, { error: 'Room not found.' });
      const cleaned = cleanStalePlayers(room);
      const currentPlayer = cleaned.players[playerId];
      if (!currentPlayer) return json(404, { error: 'Player not found in room.' });

      currentPlayer.name = sanitizePlayerName(body.name || currentPlayer.name);
      currentPlayer.classId = sanitizeClass(body.classId || currentPlayer.classId, 'unknown');
      currentPlayer.className = sanitizeClass(body.className || currentPlayer.className, 'Unknown');
      currentPlayer.updatedAt = nowIso();
      currentPlayer.snapshot = normalizeSnapshot(body.snapshot || {});
      cleaned.players[playerId] = currentPlayer;
      if (!cleaned.leaderId || !cleaned.players[cleaned.leaderId]) {
        cleaned.leaderId = pickLeaderId(cleaned.players, cleaned.leaderId);
      }
      cleaned.updatedAt = nowIso();

      const saved = await saveRoom(store, cleaned);
      return json(200, roomResponse(saved, playerId, true));
    }

    if (action === 'start_run') {
      const roomId = sanitizeRoomId(body.roomId);
      const playerId = String(body.playerId || '').trim();
      if (!roomId || !playerId) return json(400, { error: 'Missing roomId or playerId.' });
      const room = await loadRoom(store, roomId);
      if (!room) return json(404, { error: 'Room not found.' });
      const cleaned = cleanStalePlayers(room);
      if (!cleaned.players[playerId]) return json(404, { error: 'Player not found in room.' });
      if (!cleaned.leaderId || !cleaned.players[cleaned.leaderId]) {
        cleaned.leaderId = pickLeaderId(cleaned.players, cleaned.leaderId);
      }
      if (cleaned.leaderId !== playerId) {
        return json(403, { error: 'Only the team leader can start the run.' });
      }
      cleaned.run = {
        active: true,
        startedAt: nowIso(),
        seed: randomRunSeed(),
        startedBy: playerId
      };
      cleaned.updatedAt = nowIso();
      const saved = await saveRoom(store, cleaned);
      return json(200, roomResponse(saved, playerId, true));
    }

    if (action === 'leave') {
      const roomId = sanitizeRoomId(body.roomId);
      const playerId = String(body.playerId || '').trim();
      if (!roomId || !playerId) return json(400, { error: 'Missing roomId or playerId.' });
      const room = await loadRoom(store, roomId);
      if (!room) return json(200, { ok: true });
      const cleaned = cleanStalePlayers(room);
      delete cleaned.players[playerId];
      const count = Object.keys(cleaned.players).length;
      if (count <= 0) {
        await deleteRoom(store, roomId);
        return json(200, { ok: true, roomId, players: [] });
      }
      if (!cleaned.leaderId || !cleaned.players[cleaned.leaderId]) {
        cleaned.leaderId = pickLeaderId(cleaned.players, cleaned.leaderId);
      }
      cleaned.updatedAt = nowIso();
      const saved = await saveRoom(store, cleaned);
      return json(200, roomResponse(saved));
    }

    return json(400, { error: 'Unsupported action.' });
  } catch (error) {
    const message = error && error.message ? error.message : 'Unexpected team service error.';
    return json(500, { error: message });
  }
};
