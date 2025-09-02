const { default: mongoose } = require("mongoose");

const chatSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        default: "New Chat"
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    lastActivity: {
        type: Date,
        default: Date.now()
    }
}, { timestamps: true })

module.exports = mongoose.model('chat', chatSchema)