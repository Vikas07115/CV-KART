const express = require('express');
const { signUp, signIn, googleSignIn } = require('../controllers/auth.controller');

const router = express.Router();

router.post('/sign-up', signUp);
router.post('/sign-in', signIn);
router.post('/google-sign-in', googleSignIn);

module.exports = router;
