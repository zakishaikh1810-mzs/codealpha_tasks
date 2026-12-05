const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const makeToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publicUser = (u) => ({ _id: u._id, username: u.username, email: u.email, avatar: u.avatar, bio: u.bio });

exports.register = asyncHandler(async (req, res) => {
  const { username = '', email = '', password = '' } = req.body;
  if (username.trim().length < 3 || username.trim().length > 20)
    return res.status(400).json({ message: 'Username must be 3-20 characters' });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email' });
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });

  const exists = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username: username.trim() }] });
  if (exists) return res.status(400).json({ message: 'Username or email already in use' });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ username: username.trim(), email, password: hashed });
  res.status(201).json({ token: makeToken(user._id), user: publicUser(user) });
});

exports.login = asyncHandler(async (req, res) => {
  const { email = '', password = '' } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Incorrect email or password' });

  res.json({ token: makeToken(user._id), user: publicUser(user) });
});

exports.me = (req, res) => res.json({ user: publicUser(req.user) });
