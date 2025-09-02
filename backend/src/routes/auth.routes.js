const express = require('express');
const { registerUser, loginUser, logoutUser } = require('../controller/auth.controller');
const { authMiddleware } = require('../middleware/auth.middleware');

const router = express.Router()

router.post('/register', registerUser)
router.post('/login', loginUser)
router.post('/logout', logoutUser)

router.get('/me', authMiddleware, (req, res) => {
    res.json(req.user)
})



module.exports = router;