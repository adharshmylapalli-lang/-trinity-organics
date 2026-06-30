const express = require('express');
const router = express.Router();
const { createCollab, getCollabs, updateCollab } = require('../controllers/collabController');
const { protect, admin } = require('../middleware/auth');

router.post('/', createCollab);
router.get('/', protect, admin, getCollabs);
router.put('/:id', protect, admin, updateCollab);

module.exports = router;
