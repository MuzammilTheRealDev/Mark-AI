const express = require('express');
const { authMiddleware } = require('../middleware/auth.middleware');
const { createChat, fetchAllChats, fetchChatMessagesById } = require('../controller/chat.controller');


const router = express.Router()

router.route('/')
    .post(authMiddleware, createChat)
    .get(authMiddleware, fetchAllChats)

router.route('/:chatId')
    .get(authMiddleware, fetchChatMessagesById)



module.exports = router