const express = require('express');
const { getClients, createClient } = require('../controllers/clientController');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.get('/', getClients);
router.post('/', upload.single('image'), createClient);

module.exports = router;
