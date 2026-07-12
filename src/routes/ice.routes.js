const express = require('express');
const { createIceCream, getAllIceCreams, updateIceCream, deleteIceCream } = require('../controller/ice.controller');
const protect = require('../middleware/auth.middleware');
const router = express.Router();

router.post('/', protect, createIceCream);
router.get('/', getAllIceCreams);
router.put('/:id', protect, updateIceCream);
router.delete('/:id', protect, deleteIceCream);

module.exports = router;