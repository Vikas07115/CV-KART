const User = require('../models/user.model');
const JWT = require('jsonwebtoken');
const { hashPassword, comparePassword } = require('../utils/authHelper');
const { JWT_SECRET } = require('../config/env');

const buildAuthResponse = (user, message) => {
  const token = JWT.sign({ id: user._id }, JWT_SECRET);
  const { password: _password, ...rest } = user._doc;
  return { user: { ...rest, token }, message };
};

const signUp = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;
    const usernameInput = req.body.username?.trim();

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const username = (usernameInput || email.split('@')[0])
      .split(' ')
      .join('')
      .toLowerCase();

    const hashedPassword = await hashPassword(password);
    const user = new User({
      username,
      email,
      password: hashedPassword,
    });

    await user.save();

    return res.status(201).json(buildAuthResponse(user, 'Account created successfully!'));
  } catch (error) {
    console.error('Error in signUp:', error);
    return res.status(500).json({ message: 'Could not create account. Please try again.' });
  }
};

const signIn = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const passwordMatch = await comparePassword(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    return res.status(200).json(buildAuthResponse(user, 'Login successful!'));
  } catch (error) {
    console.error('Error in signIn:', error);
    return res.status(500).json({ message: 'Login failed. Please try again.' });
  }
};

const googleSignIn = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const username = req.body.username?.trim();
    const avatar = req.body.avatar;

    if (!email || !username) {
      return res.status(400).json({ message: 'Google account email and name are required' });
    }

    let user = await User.findOne({ email });
    let isNewUser = false;

    if (!user) {
      const generatePassword = Math.random().toString(36).slice(-12);
      const hashedPassword = await hashPassword(generatePassword);

      user = new User({
        username: username.split(' ').join('').toLowerCase(),
        email,
        password: hashedPassword,
        avatar: avatar || undefined,
      });

      await user.save();
      isNewUser = true;
    } else if (avatar && user.avatar !== avatar) {
      user.avatar = avatar;
      await user.save();
    }

    const message = isNewUser ? 'New user created successfully!' : 'Login successful!';
    return res.status(200).json(buildAuthResponse(user, message));
  } catch (error) {
    console.error('Error in googleSignIn:', error);
    return res.status(500).json({ message: 'Google sign-in failed. Please try again.' });
  }
};

module.exports = { signUp, signIn, googleSignIn };
