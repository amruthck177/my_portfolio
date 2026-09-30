const express = require('express');
const ContactController = require('../controllers/contactController');
const { validateContactInput } = require('../middleware/validator');
const { chatAndContactLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/', chatAndContactLimiter, validateContactInput, ContactController.sendMessage);
router.get('/', ContactController.getMessages);

module.exports = router;
