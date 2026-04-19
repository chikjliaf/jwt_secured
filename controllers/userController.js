const db = require('../database');

const getAllUsers = (req, res) => {
  db.query('SELECT id, username FROM users', (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    res.json({ message: 'Data users berhasil diambil', data: results });
  });
};

const getUserById = (req, res) => {
  db.query('SELECT id, username FROM users WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'User tidak ditemukan.' });
    res.json({ message: 'Data user ditemukan', data: results[0] });
  });
};

const createUser = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username dan password wajib diisi.' });

  db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, password], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    res.status(201).json({ message: 'User berhasil ditambahkan', id: result.insertId });
  });
};

const updateUser = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username dan password wajib diisi.' });

  db.query('UPDATE users SET username = ?, password = ? WHERE id = ?', [username, password, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'User tidak ditemukan.' });
    res.json({ message: 'User berhasil diupdate' });
  });
};

const deleteUser = (req, res) => {
  db.query('DELETE FROM users WHERE id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error', error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'User tidak ditemukan.' });
    res.json({ message: 'User berhasil dihapus' });
  });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };