const express = require('express');
const { createIceCream, getAllIceCreams,getIceCreamById, updateIceCream, deleteIceCream } = require('../controller/ice.controller');
const protect = require('../middleware/auth.middleware');
const router = express.Router();

router.post('/', protect, createIceCream);
router.get('/', getAllIceCreams);
router.get('/:id',getIceCreamById);
router.put('/:id', protect, updateIceCream);
router.delete('/:id', protect, deleteIceCream);

module.exports = router;