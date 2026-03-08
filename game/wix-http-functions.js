import wixData from 'wix-data';
import { badRequest, created, ok, serverError } from 'wix-http-functions';

const COLLECTION = 'LeaderboardScores';
const LIMIT = 10;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
};

function json(factory, payload, statusCode) {
  return factory({
    status: statusCode,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
}

function sanitizeScore(input) {
  const name = String(input?.name || 'Player').trim().slice(0, 20);
  const classId = String(input?.classId || 'unknown').trim().slice(0, 20);
  const className = String(input?.className || 'Unknown').trim().slice(0, 20);
  const time = Number(input?.time || 0);
  const kills = Number(input?.kills || 0);
  const energy = Number(input?.energy || 0);
  const date = input?.date ? new Date(input.date) : new Date();

  if (!Number.isFinite(time) || time <= 0) {
    throw new Error('Invalid time');
  }

  return {
    name,
    classId,
    className,
    time: Number(time.toFixed(2)),
    kills: Number.isFinite(kills) ? Math.max(0, Math.floor(kills)) : 0,
    energy: Number.isFinite(energy) ? Math.max(0, Math.floor(energy)) : 0,
    date: Number.isNaN(date.getTime()) ? new Date() : date
  };
}

async function fetchTopScores() {
  const result = await wixData.query(COLLECTION).descending('time').limit(LIMIT).find();
  return result.items.map((item) => ({
    name: item.name,
    classId: item.classId,
    className: item.className,
    time: Number(item.time || 0),
    kills: Number(item.kills || 0),
    energy: Number(item.energy || 0),
    date: item.date || item._createdDate
  }));
}

export async function options_scores() {
  return ok({
    headers: CORS_HEADERS,
    body: ''
  });
}

export async function get_scores() {
  try {
    const scores = await fetchTopScores();
    return json(ok, scores, 200);
  } catch (error) {
    return json(serverError, { error: 'Failed to fetch leaderboard.' }, 500);
  }
}

export async function post_scores(request) {
  let incoming;

  try {
    incoming = await request.body.json();
  } catch (error) {
    return json(badRequest, { error: 'Request body must be valid JSON.' }, 400);
  }

  let score;
  try {
    score = sanitizeScore(incoming);
  } catch (error) {
    return json(badRequest, { error: error.message || 'Invalid score payload.' }, 400);
  }

  try {
    await wixData.insert(COLLECTION, score);
    const topScores = await fetchTopScores();
    return json(created, { ok: true, topScores }, 201);
  } catch (error) {
    return json(serverError, { error: 'Failed to save score.' }, 500);
  }
}
