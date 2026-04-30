const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors()); // Mengizinkan React mengakses API ini
app.use(express.json()); // Agar API bisa membaca data JSON dari React

// 1. Setting Koneksi Database ke XAMPP
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // Default XAMPP username
  password: '',      // Default XAMPP password (biasanya kosong)
  database: 'pinjol_db'
});

// Cek apakah database berhasil nyambung
db.connect((err) => {
  if (err) {
    console.error('Yah, database gagal connect:', err);
  } else {
    console.log('Hore! Database MySQL berhasil terkoneksi.');
  }
});

// ==========================================
// 2. MEMBUAT ENDPOINT API
// ==========================================

// Endpoint Tes (Cek apakah API nyala)
app.get('/', (req, res) => {
  res.send('Halo! API Cek Pinjol sudah menyala.');
});

// Endpoint untuk mengambil semua daftar Pinjol (Fitur Cek Legalitas)
app.get('/api/pinjol', (req, res) => {
  const sql = "SELECT * FROM pinjol"; // Mengambil data dari tabel 'pinjol'
  
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Kirim data ke React dalam format JSON
    res.json(results);
  });
});

// ==========================================
// 3. MENYALAKAN SERVER
// ==========================================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server Backend berjalan di http://localhost:${PORT}`);
});