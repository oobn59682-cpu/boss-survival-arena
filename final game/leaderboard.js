(() => {
  const REFRESH_MS = 2000;
  const MAX_ROWS = 50;
  const DEFAULT_ENDPOINT = '/.netlify/functions/scores';

  const statusEl = document.getElementById('leaderboardStatus');
  const soloRowsEl = document.getElementById('leaderboardSoloRows');
  const teamRowsEl = document.getElementById('leaderboardTeamRows');
  let pollInFlight = false;

  function resolveAbsoluteUrl(value) {
    if (!value) return '';
    try {
      return new URL(value, window.location.href).toString();
    } catch (_error) {
      return '';
    }
  }

  function resolveEndpointCandidates() {
    let explicitUrl = '';
    let altScoreUrl = '';
    try {
      const params = new URLSearchParams(window.location.search || '');
      explicitUrl = (params.get('leaderboardUrl') || '').trim();
      altScoreUrl = (params.get('scoresUrl') || params.get('scoreUrl') || '').trim();
    } catch (_error) {
      explicitUrl = '';
      altScoreUrl = '';
    }

    const runtimeUrl = String(window.__GLOBAL_LEADERBOARD_URL || '').trim();
    const raw = [
      explicitUrl,
      altScoreUrl,
      runtimeUrl,
      DEFAULT_ENDPOINT,
      '/.netlify/functions/scores/',
      '/_functions/scores',
      '/_functions/scores/',
      '/api/scores',
      '/api/scores/'
    ].filter(Boolean);

    const seen = new Set();
    const out = [];
    raw.forEach((entry) => {
      const abs = resolveAbsoluteUrl(entry);
      if (!abs) return;
      if (!seen.has(abs)) {
        seen.add(abs);
        out.push(abs);
      }
      try {
        const parsed = new URL(abs);
        const variants = [
          `${parsed.origin}/api/scores`,
          `${parsed.origin}/api/scores/`,
          `${parsed.origin}/.netlify/functions/scores`,
          `${parsed.origin}/.netlify/functions/scores/`,
          `${parsed.origin}/_functions/scores`,
          `${parsed.origin}/_functions/scores/`
        ];
        variants.forEach((variant) => {
          if (seen.has(variant)) return;
          seen.add(variant);
          out.push(variant);
        });
      } catch (_error) {
        // ignore malformed candidates
      }
    });
    return out;
  }

  function formatTime(seconds) {
    const value = Number(seconds || 0);
    return `${value.toFixed(1)}s`;
  }

  function sanitizeTeamMembers(rawMembers, fallbackName = '') {
    const source = Array.isArray(rawMembers)
      ? rawMembers
      : (typeof rawMembers === 'string' ? rawMembers.split(',') : []);
    const out = [];
    const seen = new Set();
    source.forEach((raw) => {
      const name = String(raw || '').trim().slice(0, 20);
      if (!name) return;
      const key = name.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push(name);
    });
    const fallback = String(fallbackName || '').trim().slice(0, 20);
    if (!out.length && fallback) out.push(fallback);
    return out.slice(0, 4);
  }

  function normalizeEntries(raw) {
    const source = Array.isArray(raw)
      ? raw
      : (Array.isArray(raw?.topScores) ? raw.topScores : (Array.isArray(raw?.scores) ? raw.scores : []));
    return source
      .map((entry) => {
        const mode = String(entry?.mode || 'solo').toLowerCase() === 'team' ? 'team' : 'solo';
        const name = String(entry?.name || 'Player').slice(0, 20);
        return {
          name,
          className: String(entry?.className || 'Unknown').slice(0, 20),
          mode,
          teamMembers: mode === 'team' ? sanitizeTeamMembers(entry?.teamMembers, name) : [],
          time: Number(entry?.time || 0),
          kills: Number(entry?.kills || 0),
          bossesDefeated: Number(entry?.bossesDefeated || 0),
          energy: Number(entry?.energy || 0),
          date: entry?.date || new Date().toISOString()
        };
      })
      .sort((a, b) => {
        if (b.time !== a.time) return b.time - a.time;
        if (b.kills !== a.kills) return b.kills - a.kills;
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
  }

  function renderRows(targetEl, entries, mode) {
    if (!targetEl) return;
    targetEl.innerHTML = '';
    if (!entries.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = mode === 'team' ? 6 : 7;
      td.className = 'leaderboard-empty';
      td.textContent = mode === 'team'
        ? 'No team scores yet.'
        : 'No solo scores yet.';
      tr.appendChild(td);
      targetEl.appendChild(tr);
      return;
    }

    entries.forEach((entry, index) => {
      const tr = document.createElement('tr');
      const fields = mode === 'team'
        ? [
          String(index + 1),
          entry.teamMembers.length ? entry.teamMembers.join(', ') : entry.name,
          formatTime(entry.time),
          String(Number(entry.kills || 0)),
          String(Number(entry.bossesDefeated || 0)),
          String(Number(entry.energy || 0))
        ]
        : [
          String(index + 1),
          entry.name || 'Player',
          entry.className || 'Unknown',
          formatTime(entry.time),
          String(Number(entry.kills || 0)),
          String(Number(entry.bossesDefeated || 0)),
          String(Number(entry.energy || 0))
        ];

      fields.forEach((value, fieldIndex) => {
        const td = document.createElement('td');
        td.textContent = value;
        if (mode === 'team' && fieldIndex === 1) {
          td.className = 'leaderboard-team-members';
        }
        tr.appendChild(td);
      });

      targetEl.appendChild(tr);
    });
  }

  async function loadScores() {
    if (pollInFlight) return;
    pollInFlight = true;
    try {
      const candidates = resolveEndpointCandidates();
      let data = null;
      let usedEndpoint = '';
      let lastStatus = 0;
      let lastError = null;
      const tried = [];

      for (const endpoint of candidates) {
        try {
          const response = await fetch(endpoint, { cache: 'no-store' });
          tried.push(`${endpoint} -> ${response.status}`);
          if (!response.ok) {
            lastStatus = response.status;
            if (response.status === 404 || response.status === 405 || response.status === 502 || response.status === 503 || response.status === 504) {
              continue;
            }
            continue;
          }
          data = await response.json();
          usedEndpoint = endpoint;
          break;
        } catch (error) {
          lastError = error;
        }
      }

      if (!data) {
        if (lastStatus) throw new Error(`HTTP ${lastStatus}`);
        if (lastError) throw lastError;
        throw new Error('No working leaderboard endpoint');
      }

      const entries = normalizeEntries(data);
      const solo = entries.filter((entry) => entry.mode === 'solo').slice(0, MAX_ROWS);
      const team = entries.filter((entry) => entry.mode === 'team').slice(0, MAX_ROWS);
      renderRows(soloRowsEl, solo, 'solo');
      renderRows(teamRowsEl, team, 'team');
      const now = new Date().toLocaleTimeString();
      statusEl.textContent = `Live global scores · updated ${now} · Solo ${solo.length} / Team ${team.length}`;
      if (usedEndpoint) {
        statusEl.title = `Source: ${usedEndpoint}`;
      }
    } catch (error) {
      statusEl.textContent = `Leaderboard offline (${error.message}).`;
      statusEl.title = tried.length ? `Tried: ${tried.join(' | ')}` : 'Checked endpoint routes and received no successful response.';
      renderRows(soloRowsEl, [], 'solo');
      renderRows(teamRowsEl, [], 'team');
    } finally {
      pollInFlight = false;
    }
  }

  loadScores();
  setInterval(loadScores, REFRESH_MS);
})();
