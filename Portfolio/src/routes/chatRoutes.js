// src/routes/chatRoutes.js
'use strict';

const express = require('express');
const ChatController = require('../controllers/chatController');
const { validateAiQuery } = require('../middleware/validator');
const { chatAndContactLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/', chatAndContactLimiter, validateAiQuery, ChatController.chat);
router.post('/chat', chatAndContactLimiter, validateAiQuery, ChatController.chat);
router.get('/suggestions', ChatController.getSuggestions);

module.exports = router;
