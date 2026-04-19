const express = require('express');
const router = express.Router();
const { getAllTransaksi, getTransaksiById, createTransaksi, updateTransaksi, deleteTransaksi } = require('../controllers/transaksiController');
const verifyToken = require('../middlewares/authMiddleware');

router.get('/', verifyToken, getAllTransaksi);
router.get('/:id', verifyToken, getTransaksiById);
router.post('/', verifyToken, createTransaksi);
router.put('/:id', verifyToken, updateTransaksi);
router.delete('/:id', verifyToken, deleteTransaksi);

module.exports = router;