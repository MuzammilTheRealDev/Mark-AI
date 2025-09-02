const userModel = require("../model/user.model");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')

const registerUser = async (req, res) => {
    try {
        const {  firstName, lastName , email, password } = req.body;
        const isExisting = await userModel.findOne({ email })
        if (isExisting) return res.status(409).json({ message: "Email already exists" })
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await userModel.create({
            fullName: {
                firstName,
                lastName
            },
            email,
            password: hashedPassword
        })
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
        res.cookie('token', token)
        res.status(201).json({
            message: "User created successfully",
            user: {
                email: user.email,
                _id: user._id,
                fullName: user.fullName
            }
        })
    } catch (error) {
        res.status(501).json({ message: 'Internal server error', error:error.message })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email })
        if (!user) return res.status(401).json({ message: "Invalid email or password" })
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (!isPasswordMatch) return res.status(401).json({ message: "Invalid email or password" })
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
        res.cookie('token', token)
        res.status(201).json({
            message: "User login successfully",
            user: {
                email: user.email,
                _id: user._id,
                fullName: user.fullName
            }
        })
    } catch (error) {
        res.status(501).json({ message: 'Internal server error', error })
    }
}

const logoutUser = async (req, res) => {
    try {
        res.cookie('token', "")
        res.status(201).json({ message: "User logout Successfully" })
    } catch (error) {
        res.status(501).json({ message: 'Internal server error', error })
    }
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser
}