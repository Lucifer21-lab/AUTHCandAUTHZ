
const express = require('express');
const router = express.Router();

const { signup, login } = require('../Controllers/Auth')
const { auth, isStudent, isAdmin } = require('../Middlewares/auth')

router.post("/signup", signup);
router.post('/login', login);

// Protected Routes

// this is used because in many educational websites there are some pages which can only be accesed by registered student or admin 
// and can't be accessed in unsigned mode
router.get('/auth', auth, (req, res) => {
    res.json({
        success: true,
        message: "You are an authorised person."
    })
})

router.get('/student', auth, isStudent, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to protected route for Student",
    })
})

router.get('/admin', auth, isAdmin, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to protected route for Admin",
    })
})

module.exports = router;