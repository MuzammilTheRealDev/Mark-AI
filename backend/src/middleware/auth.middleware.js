const jwt = require("jsonwebtoken")
const userModel = require("../model/user.model")

const authMiddleware = async (req, res, next) => {
    const { token } = req.cookies
    if (!token) return res.status(404).json({ message: "No token found Please login." })
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.id)
        if (!user) return res.status(401).json({ message: "Unauthorized User" })
        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({ message: "Token is Invalid Please login again", error: error.message })
    }
}

module.exports = {
    authMiddleware
}