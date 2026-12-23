const express = require('express');
const router = express.Router();
const sepayWebhookController = require('../controllers/sepayWebhookController');
const sepayWebhookAuth = require('../middleware/sepayWebhookAuth');

// Route xử lý webhook từ Sepay
router.post('/webhook', sepayWebhookAuth, sepayWebhookController.handleWebhook);

module.exports = router;