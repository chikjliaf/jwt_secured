const db = require('../database');

const getAllBarang = (req, res) => {
  db.query('SELECT * FROM barang', (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    res.json({ message: 'Data barang berhasil diambil', data: results });
  });
};

const getBarangById = (req, res) => {
  db.query('SELECT * FROM barang WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Barang tidak ditemukan.' });
    res.json({ message: 'Data barang ditemukan', data: results[0] });
  });
};

const createBarang = (req, res) => {
  const { nama, harga } = req.body;
  if (!nama || harga === undefined) return res.status(400).json({ message: 'Nama dan harga wajib diisi.' });

  db.query('INSERT INTO barang (nama, harga) VALUES (?, ?)', [nama, harga], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    res.status(201).json({ message: 'Barang berhasil ditambahkan', id: result.insertId });
  });
};

const updateBarang = (req, res) => {
  const { nama, harga } = req.body;
  if (!nama || harga === undefined) return res.status(400).json({ message: 'Nama dan harga wajib diisi.' });

  db.query('UPDATE barang SET nama = ?, harga = ? WHERE id = ?', [nama, harga, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Barang tidak ditemukan.' });
    res.json({ message: 'Barang berhasil diupdate' });
  });
};

const deleteBarang = (req, res) => {
  db.query('DELETE FROM barang WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Barang tidak ditemukan.' });
    res.json({ message: 'Barang berhasil dihapus' });
  });
};

module.exports = { getAllBarang, getBarangById, createBarang, updateBarang, deleteBarang };