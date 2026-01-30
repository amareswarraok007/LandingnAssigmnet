const express = require('express');
const { getSubscribers, createSubscriber } = require('../controllers/subscriberController');

const router = express.Router();

router.get('/', getSubscribers);
router.post('/', createSubscriber);

module.exports = router;
