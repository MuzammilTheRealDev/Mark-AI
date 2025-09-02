const chatModel = require("../model/chat.model")
const messageModel = require("../model/message.model")

const createChat = async (req, res) => {
    try {
        const { title } = req.body
        const user = req.user
        const chat = await chatModel.create({
            title,
            userId: user._id
        })
        res.status(201).json({
            message: "New chat created successfully",
            chat
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

const fetchAllChats = async (req, res) => {
    try {
        const chats = await chatModel.find({ userId: req.user._id }).sort({ lastActivity: -1 })
        if (!chats) return res.status(404).json({ messages: "Failed to fetched all chats" })
        res.status(200).json({
            chats
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

const fetchChatMessagesById = async (req, res) => {
    try {
        const { chatId } = req.params;
        if (!chatId) return res.status(400).json({ message: "Chat id is required" })
        const messages = await messageModel.find({ chatId })
        if (!messages) return res.status(404).json({ message: "Messages not found" })
        res.status(200).json({ messages })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

module.exports = {
    createChat,
    fetchAllChats,
    fetchChatMessagesById
}