let getStore = null;
try {
  ({ getStore } = require('@netlify/blobs'));
} catch (_error) {
  getStore = null;
}

const STORE_NAME = 'boss-survival-arena';
const SCORES_KEY = 'scores-v1';
const MAX_STORED_SCORES = 500;
const MAX_RETURNED_SCORES = 200;
const MAX_NAME_LENGTH = 20;
const MAX_TEAM_MEMBERS = 4;
const MEMORY_STORE_KEY = '__BOSS_SURVIVAL_SCORES__';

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

function sanitizeMode(value) {
  return String(value || '').toLowerCase() === 'team' ? 'team' : 'solo';
}

function sanitizeRoomId(value) {
  return String(value || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

function sanitizeTeamMembers(input, fallbackName = '') {
  const source = Array.isArray(input)
    ? input
    : (typeof input === 'string' ? input.split(',') : []);
  const out = [];
  const seen = new Set();

  source.forEach((raw) => {
    const name = String(raw || '').trim().slice(0, MAX_NAME_LENGTH);
    if (!name) return;
    const key = name.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(name);
  });

  const fallback = String(fallbackName || '').trim().slice(0, MAX_NAME_LENGTH);
  if (!out.length && fallback) out.push(fallback);
  return out.slice(0, MAX_TEAM_MEMBERS);
}

function normalizeScore(input = {}) {
  const safeTime = Number(input.time || 0);
  const safeKills = Number(input.kills || 0);
  const safeBosses = Number(input.bossesDefeated || 0);
  const safeEnergy = Number(input.energy || 0);

  const name = String(input.name || 'Player').trim().slice(0, MAX_NAME_LENGTH) || 'Player';
  const mode = sanitizeMode(input.mode);
  const teamMembers = mode === 'team'
    ? sanitizeTeamMembers(input.teamMembers, name)
    : [];

  return {
    name,
    classId: String(input.classId || 'unknown').trim().slice(0, 20) || 'unknown',
    className: String(input.className || 'Unknown').trim().slice(0, 24) || 'Unknown',
    mode,
    teamMembers,
    roomId: sanitizeRoomId(input.roomId),
    runId: String(input.runId || '').trim().slice(0, 120),
    time: Number.isFinite(safeTime) ? Math.max(0, safeTime) : 0,
    kills: Number.isFinite(safeKills) ? Math.max(0, Math.round(safeKills)) : 0,
    bossesDefeated: Number.isFinite(safeBosses) ? Math.max(0, Math.round(safeBosses)) : 0,
    energy: Number.isFinite(safeEnergy) ? Math.max(0, Math.round(safeEnergy)) : 0,
    date: new Date(input.date || Date.now()).toISOString()
  };
}

function scoreIsBetter(candidate, reference) {
  if (candidate.time !== reference.time) return candidate.time > reference.time;
  if (candidate.kills !== reference.kills) return candidate.kills > reference.kills;
  return new Date(candidate.date).getTime() > new Date(reference.date).getTime();
}

function sortScores(scores) {
  return scores.sort((a, b) => {
    if (b.time !== a.time) return b.time - a.time;
    if (b.kills !== a.kills) return b.kills - a.kills;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

function getOptionalBlobsConfig() {
  const siteID = String(
    process.env.BLOBS_SITE_ID
    || process.env.NETLIFY_SITE_ID
    || process.env.SITE_ID
    || ''
  ).trim();
  const token = String(
    process.env.BLOBS_TOKEN
    || process.env.NETLIFY_AUTH_TOKEN
    || process.env.NETLIFY_API_TOKEN
    || ''
  ).trim();

  if (!siteID || !token) return null;
  return { siteID, token };
}

function createScoresStore() {
  if (typeof getStore !== 'function') return null;
  const auth = getOptionalBlobsConfig();
  if (auth) {
    return getStore(STORE_NAME, auth);
  }
  return getStore(STORE_NAME);
}

async function loadScores(store) {
  if (!store) {
    const raw = globalThis[MEMORY_STORE_KEY];
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeScore);
    } catch (_error) {
      return [];
    }
  }

  try {
    const raw = await store.get(SCORES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeScore);
  } catch (_error) {
    return [];
  }
}

async function saveScores(store, scores) {
  if (!store) {
    globalThis[MEMORY_STORE_KEY] = JSON.stringify(scores);
    return;
  }
  await store.set(SCORES_KEY, JSON.stringify(scores));
}

function upsertTeamScore(existingScores, incoming) {
  if (incoming.mode !== 'team' || !incoming.runId) {
    existingScores.push(incoming);
    return existingScores;
  }

  const index = existingScores.findIndex((entry) => entry.mode === 'team' && entry.runId === incoming.runId);
  if (index === -1) {
    existingScores.push(incoming);
    return existingScores;
  }

  const current = existingScores[index];
  const mergedMembers = sanitizeTeamMembers(
    [
      ...(Array.isArray(current.teamMembers) ? current.teamMembers : []),
      ...(Array.isArray(incoming.teamMembers) ? incoming.teamMembers : []),
      current.name,
      incoming.name
    ],
    incoming.name
  );

  const best = scoreIsBetter(incoming, current) ? incoming : current;
  existingScores[index] = {
    ...best,
    teamMembers: mergedMembers
  };
  return existingScores;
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
  try {
    store = createScoresStore();
  } catch (_error) {
    store = null;
  }

  try {
    if (event.httpMethod === 'GET') {
      const mode = sanitizeMode(event.queryStringParameters && event.queryStringParameters.mode);
      const modeSpecified = String((event.queryStringParameters && event.queryStringParameters.mode) || '').trim().length > 0;
      let scores = sortScores(await loadScores(store));
      if (modeSpecified) {
        scores = scores.filter((entry) => entry.mode === mode);
      }
      scores = scores.slice(0, MAX_RETURNED_SCORES);
      return json(200, scores);
    }

    if (event.httpMethod === 'POST') {
      let parsedBody;
      try {
        parsedBody = JSON.parse(event.body || '{}');
      } catch (_error) {
        return json(400, { error: 'Invalid JSON body.' });
      }

      const incoming = normalizeScore(parsedBody);
      if (incoming.time <= 0) {
        return json(400, { error: 'Score time must be greater than zero.' });
      }

      const currentScores = await loadScores(store);
      const mergedScores = upsertTeamScore(currentScores, incoming);
      const nextScores = sortScores(mergedScores).slice(0, MAX_STORED_SCORES);
      await saveScores(store, nextScores);

      return json(201, { ok: true });
    }

    return json(405, { error: 'Method not allowed.' });
  } catch (error) {
    const message = error && error.message ? error.message : 'Unexpected scores service error.';
    return json(500, { error: message });
  }
};
