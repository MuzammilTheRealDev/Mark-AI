const { default: mongoose } = require("mongoose");

const messageSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    chatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "chat",
        required: true
    },
    content: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["user", "model", "system"],
        default: "user"
    }
},{ timestamps: true })

module.exports = mongoose.model("message",messageSchema)