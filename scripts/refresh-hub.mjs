#!/usr/bin/env node
/**
 * refresh-hub.mjs — Zero-dependency auto-updater for hub/data.json.
 * Fetches live GitHub latest-commit & open-PR counts for public repos and
 * checks HTTP health for each project's live_url, stamping NZDT/NZST time.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.resolve(__dirname, '..', 'hub', 'data.json');
const GH_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

function nzTimestamp() {
  const parts = new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value || '';
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')} ${get('timeZoneName') || 'NZ'}`;
}

async function fetchJson(url) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'aden-hub-refresher',
  };
  if (GH_TOKEN) headers.Authorization = `Bearer ${GH_TOKEN}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
  if (!res.ok) return null;
  return res.json();
}

async function probeUrl(url) {
  const started = Date.now();
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
      headers: { 'User-Agent': 'aden-hub-healthcheck' },
    });
    return { ok: res.ok, status: res.status, latency_ms: Date.now() - started };
  } catch {
    return { ok: false, status: 0, latency_ms: Date.now() - started };
  }
}

async function main() {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  const data = JSON.parse(raw);

  // Deduplicate repo fetches
  const slugs = [...new Set((data.projects || []).map((p) => p.repo_slug).filter(Boolean))];
  const ghCache = new Map();
  for (const slug of slugs) {
    const [commits, prs] = await Promise.all([
      fetchJson(`https://api.github.com/repos/${slug}/commits?per_page=1`).catch(() => null),
      fetchJson(`https://api.github.com/repos/${slug}/pulls?state=open&per_page=30`).catch(() => null),
    ]);
    const c = Array.isArray(commits) ? commits[0] : null;
    if (c) {
      ghCache.set(slug, {
        last_commit_sha: String(c.sha || '').slice(0, 7),
        last_commit_date: c.commit?.committer?.date || '',
        last_commit_msg: String(c.commit?.message || '').split('\n')[0].slice(0, 72),
        open_prs: Array.isArray(prs) ? prs.length : 0,
      });
    }
  }

  // Deduplicate live URL checks
  const liveUrls = [...new Set((data.projects || []).map((p) => p.live_url).filter((u) => u && u.startsWith('https://')))];
  const liveCache = new Map();
  await Promise.all(
    liveUrls.map(async (u) => {
      liveCache.set(u, await probeUrl(u));
    })
  );

  for (const p of data.projects || []) {
    if (p.repo_slug && ghCache.has(p.repo_slug)) {
      p.github = ghCache.get(p.repo_slug);
    }
    if (p.live_url && liveCache.has(p.live_url)) {
      p.live_check = liveCache.get(p.live_url);
    }
  }

  data.auto_refreshed_nz = nzTimestamp();
  const next = JSON.stringify(data, null, 2) + '\n';
  fs.writeFileSync(DATA_PATH, next, 'utf8');
  console.log(`Updated hub/data.json: ${ghCache.size}/${slugs.length} repos, ${liveCache.size} live URLs @ ${data.auto_refreshed_nz}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
