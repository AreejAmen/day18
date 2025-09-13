const express = require('express');
const {login} = require('../controllers/auth/loginController')
const {logout} = require('../controllers/auth/logoutController')
const {register} = require('../controllers/auth/registerController')
const {verifiedAccount} = require('../controllers/auth/verifiedAccountController')
const {sendOtp} = require('../controllers/auth/sendotpController')
const {newPassword} = require('../controllers/auth/newPasswordController')
const router = express.Router();

router.post('/login', login)
router.get('/logout', logout)
router.post('/register', register)
router.post('/verified-account', verifiedAccount)
router.post('/send-otp',sendOtp)
router.post('/new-password',newPassword)

module.exports = router