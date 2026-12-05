const User = require('../models/User');
const Post = require('../models/Post');
const attachComments = require('../utils/attachComments');
const asyncHandler = require('../utils/asyncHandler');

exports.getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('username avatar bio createdAt').lean();
  if (!user) return res.status(404).json({ message: 'User not found' });

  const posts = await Post.find({ author: user._id }).sort({ createdAt: -1 }).populate('author', 'username avatar').lean();
  res.json({ user, posts: await attachComments(posts) });
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const bio = (req.body.bio || '').trim();
  const avatar = (req.body.avatar || '').trim();
  if (bio.length > 160) return res.status(400).json({ message: 'Bio must be 160 characters or fewer' });
  if (avatar && !/^https?:\/\/\S+$/i.test(avatar))
    return res.status(400).json({ message: 'Profile picture must be a valid http(s) URL' });

  req.user.bio = bio;
  req.user.avatar = avatar;
  await req.user.save();
  const { _id, username, email } = req.user;
  res.json({ user: { _id, username, email, avatar, bio } });
});
