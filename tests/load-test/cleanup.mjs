import fs from 'fs';
import path from 'path';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Menghapus seluruh sesi kelas sintetis yang dibuat selama pengujian agar database tetap bersih.
 * Menyertakan mekanisme retry otomatis jika koneksi database sempat padat setelah stress test.
 */
export async function cleanupTestSessions(baseUrl, createdSessions, metrics) {
  const results = [];

  for (const item of createdSessions) {
    const { roomCode, token } = item;
    let lastResult = { roomCode, ok: false, status: 0, message: '' };

    for (let attempt = 1; attempt <= 3; attempt++) {
      const t0 = performance.now();
      try {
        const res = await fetch(`${baseUrl}/api/sessions/${encodeURIComponent(roomCode)}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          signal: AbortSignal.timeout(15000),
        });
        const duration = performance.now() - t0;
        const body = await res.json().catch(() => ({}));
        metrics?.record('DELETE /api/sessions/:roomCode', res.status, duration, res.ok ? null : body.message);
        lastResult = {
          roomCode,
          ok: (res.ok && body.success !== false) || res.status === 404,
          status: res.status,
          message: body.message || '',
        };
        if (lastResult.ok) break;
      } catch (err) {
        const duration = performance.now() - t0;
        metrics?.record('DELETE /api/sessions/:roomCode', 0, duration, err.message);
        lastResult = { roomCode, ok: false, status: 0, message: err.message };
      }

      if (attempt < 3) {
        await sleep(2500);
      }
    }

    results.push(lastResult);
  }

  return results;
}

// Memungkinkan pembersihan manual dari file sesi terakhir: node tests/load-test/cleanup.mjs <url>
if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  const targetUrl = (process.argv[2] || process.env.TARGET_URL || '').replace(/\/$/, '');
  const statePath = path.resolve(process.cwd(), 'tests/load-test/reports/last-run-sessions.json');
  if (!targetUrl || !fs.existsSync(statePath)) {
    console.error('Pemakaian: node tests/load-test/cleanup.mjs https://domain-anda.vercel.app');
    process.exit(1);
  }
  const saved = JSON.parse(fs.readFileSync(statePath, 'utf8'));
  const results = await cleanupTestSessions(targetUrl, saved, null);
  console.log('Hasil cleanup:', results);
}
