const express = require('express');
const path = require('path');

const app = express();

// ====== Middleware dasar ======
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ====== Sajikan portfolio statis ======
app.use(express.static(path.join(__dirname, 'public')));

// ====== Endpoint "berat" (simulasi CPU bound) ======
// WARNING: Jalankan hanya di lokal/VM milik sendiri!
app.get('/heavy', (req, res) => {
  // Lama komputasi (ms). Bisa diatur via query: /heavy?ms=500
  const targetMs = Math.max(0, Math.min(10000, parseInt(req.query.ms || '500', 10)));
  const end = Date.now() + targetMs;

  // Busy-wait sederhana (CPU-bound). Untuk demo beban.
  // Alternatif: gunakan delay setTimeout bila mau IO-bound simulasi.
  while (Date.now() < end) {
    // operasi ringan supaya loop tidak dioptimasi
    Math.sqrt(Math.random() * 1000);
  }
  res.json({ ok: true, took_ms: targetMs });
});

// Endpoint delay IO (opsional): /sleep?ms=500
app.get('/sleep', async (req, res) => {
  const ms = Math.max(0, Math.min(20000, parseInt(req.query.ms || '800', 10)));
  await new Promise(r => setTimeout(r, ms));
  res.json({ ok: true, slept_ms: ms });
});

// Healthcheck
app.get('/ping', (_req, res) => res.send('pong'));

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server jalan di http://127.0.0.1:${PORT}`);
});
