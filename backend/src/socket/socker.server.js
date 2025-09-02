const { Server } = require("socket.io");
const cookie = require('cookie');
const { generateContent, generateVectors, generateChatTitle } = require("../service/ai.service");
const jwt = require("jsonwebtoken");
const userModel = require("../model/user.model");
const messageModel = require("../model/message.model");
const { createMemory, queryMemory } = require("../service/vector.service");
const chatModel = require("../model/chat.model");
const { default: mongoose } = require("mongoose");

const socketServerSetup = async (httpServer) => {
    const io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL,
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    io.use(async (socket, next) => {
        const { token } = cookie.parse(socket.handshake.headers?.cookie || "")
        if (!token) return next(new Error("No token found"))
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            const user = await userModel.findById(decoded.id)
            if (!user) return next(Error("Unauthorized user"))
            socket.user = user
            next()
        } catch (error) {
            return next(Error("Invalid Token"))
        }
    })

    io.on("connection", (socket) => {
        console.log('A user connected', socket.id);

        socket.on("ai-message", async ({ chatId, content }) => {

            let chat

            if (mongoose.Types.ObjectId.isValid(chatId)) {
                chat = await chatModel.findById(chatId)
            }

            if (!chat) {
                chat = await chatModel.create({
                    userId: socket.user._id
                })

                socket.emit("chat-created", { oldId: chatId, newId: chat._id.toString() })
                chatId = chat._id.toString();
            }


            const [message, promptVectors] = await Promise.all([
                messageModel.create({
                    userId: socket.user._id,
                    chatId: chat._id,
                    content,
                    role: "user"
                }),
                generateVectors(content)
            ])

            await chatModel.findByIdAndUpdate(chat._id, { lastActivity: new Date() });


            const msgCount = await messageModel.countDocuments({ chatId: chat._id });
            if (msgCount === 1) {
                try {
                    const title = await generateChatTitle(content)
                    console.log(title);

                    await chatModel.findByIdAndUpdate(chat._id, { title })
                    socket.emit("chat-title-updated", { chatId: chat._id.toString(), title });
                } catch (error) {
                    console.error("Failed to generate title", error.message)
                    const fallBackTitle = content.split(" ").slice(0, 5).join(" ")
                    await chatModel.findByIdAndUpdate(chat._id, { title: fallBackTitle })

                    socket.emit("chat-title-updated", { chatId: chat._id.toString(), title: fallBackTitle });
                }
            }

            const [memory, chatHistory] = await Promise.all([
                queryMemory({
                    queryVector: promptVectors,
                    limit: 3,
                    metadata: {
                        userId: socket.user._id
                    }
                }),
                (await messageModel.find({ chatId }).sort({ createdAt: -1 }).limit(20).lean()).reverse()
            ])

            await createMemory({
                messageId: message._id,
                vectors: promptVectors,
                metadata: {
                    chatId,
                    userId: socket.user._id,
                    text: content
                }
            })


            const stm = chatHistory.map((item) => {
                return {
                    role: item.role === "model" ? "model" : "user",
                    parts: [{ text: item.content || "" }]
                }
            })

            const latestUserMessage = {
                role: "user",
                parts: [{
                    text: `
        Context from past chats: 
        ${memory.map(item => item.metadata.text).join("\n")}

        Actual question:
        ${content}
        `
                }]
            }

            console.log(latestUserMessage, ...stm);


            const response = await generateContent([...stm, latestUserMessage])

            console.log("AI Response sending:", response);


            socket.emit("ai-response", {
                chatId,
                content: response
            })

            const [messageResponse, responseVector] = await Promise.all([
                messageModel.create({
                    userId: socket.user._id,
                    chatId,
                    content: response,
                    role: "model"
                }),
                generateVectors(response)
            ])

            await chatModel.findByIdAndUpdate(chatId, { lastActivity: new Date() });
            io.to(socket.id).emit("chat-updated", { chatId, lastActivity: new Date() });


            await createMemory({
                messageId: messageResponse._id,
                vectors: responseVector,
                metadata: {
                    chatId,
                    userId: socket.user._id,
                    text: response
                }
            })

        })

        socket.on("disconnect", () => {
            console.log("A user disconnected", socket.id);
        })
    });
}


module.exports = socketServerSetup