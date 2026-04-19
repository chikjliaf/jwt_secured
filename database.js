const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'db_jwt'
});

db.connect((err) => {
  if (err) {
    console.error('Gagal koneksi ke database:', err.message);
    process.exit(1);
  }
  console.log('Berhasil koneksi ke database MySQL');
});

module.exports = db;