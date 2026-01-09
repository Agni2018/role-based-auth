const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  changePassword
} = require('../controllers/auth.controller');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/change-password', changePassword);

module.exports = router;
