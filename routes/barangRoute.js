const express = require('express');
const router = express.Router();
const { getAllBarang, getBarangById, createBarang, updateBarang, deleteBarang } = require('../controllers/barangController');
const verifyToken = require('../middlewares/authMiddleware');

router.get('/', verifyToken, getAllBarang);
router.get('/:id', verifyToken, getBarangById);
router.post('/', verifyToken, createBarang);
router.put('/:id', verifyToken, updateBarang);
router.delete('/:id', verifyToken, deleteBarang);

module.exports = router;