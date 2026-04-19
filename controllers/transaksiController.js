const db = require('../database');

const getAllTransaksi = (req, res) => {
  const sql = `
    SELECT t.id, u.username, b.nama AS barang, b.harga, t.jumlah, (b.harga * t.jumlah) AS total
    FROM transaksi t
    JOIN users u ON t.user_id = u.id
    JOIN barang b ON t.barang_id = b.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    res.json({ message: 'Data transaksi berhasil diambil', data: results });
  });
};

const getTransaksiById = (req, res) => {
  const sql = `
    SELECT t.id, u.username, b.nama AS barang, b.harga, t.jumlah, (b.harga * t.jumlah) AS total
    FROM transaksi t
    JOIN users u ON t.user_id = u.id
    JOIN barang b ON t.barang_id = b.id
    WHERE t.id = ?
  `;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Transaksi tidak ditemukan.' });
    res.json({ message: 'Data transaksi ditemukan', data: results[0] });
  });
};

const createTransaksi = (req, res) => {
  const { user_id, barang_id, jumlah } = req.body;
  if (!user_id || !barang_id || !jumlah) {
    return res.status(400).json({ message: 'user_id, barang_id, dan jumlah wajib diisi.' });
  }

  db.query('INSERT INTO transaksi (user_id, barang_id, jumlah) VALUES (?, ?, ?)', [user_id, barang_id, jumlah], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    res.status(201).json({ message: 'Transaksi berhasil ditambahkan', id: result.insertId });
  });
};

const updateTransaksi = (req, res) => {
  const { user_id, barang_id, jumlah } = req.body;
  if (!user_id || !barang_id || !jumlah) {
    return res.status(400).json({ message: 'user_id, barang_id, dan jumlah wajib diisi.' });
  }

  db.query('UPDATE transaksi SET user_id = ?, barang_id = ?, jumlah = ? WHERE id = ?', [user_id, barang_id, jumlah, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Transaksi tidak ditemukan.' });
    res.json({ message: 'Transaksi berhasil diupdate' });
  });
};

const deleteTransaksi = (req, res) => {
  db.query('DELETE FROM transaksi WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Transaksi tidak ditemukan.' });
    res.json({ message: 'Transaksi berhasil dihapus' });
  });
};

module.exports = { getAllTransaksi, getTransaksiById, createTransaksi, updateTransaksi, deleteTransaksi };