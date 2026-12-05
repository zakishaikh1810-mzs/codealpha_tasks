const Post = require('../models/Post');
const Comment = require('../models/Comment');
const attachComments = require('../utils/attachComments');
const asyncHandler = require('../utils/asyncHandler');

exports.getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).populate('author', 'username avatar').lean();
  res.json(await attachComments(posts));
});

exports.createPost = asyncHandler(async (req, res) => {
  const content = (req.body.content || '').trim();
  if (!content) return res.status(400).json({ message: 'Post cannot be empty' });
  if (content.length > 500) return res.status(400).json({ message: 'Post must be 500 characters or fewer' });

  const post = await Post.create({ author: req.user._id, content });
  const populated = await Post.findById(post._id).populate('author', 'username avatar').lean();
  res.status(201).json({ ...populated, comments: [] });
});

exports.deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  if (!post.author.equals(req.user._id)) return res.status(403).json({ message: 'You can only delete your own posts' });

  await Comment.deleteMany({ post: post._id });
  await post.deleteOne();
  res.json({ message: 'Post deleted' });
});

// Like if not liked yet, otherwise unlike
exports.toggleLike = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });

  const liked = post.likes.some((id) => id.equals(req.user._id));
  if (liked) post.likes.pull(req.user._id);
  else post.likes.push(req.user._id);
  await post.save();
  res.json({ likes: post.likes });
});

exports.addComment = asyncHandler(async (req, res) => {
  const text = (req.body.text || '').trim();
  if (!text) return res.status(400).json({ message: 'Comment cannot be empty' });
  if (text.length > 300) return res.status(400).json({ message: 'Comment must be 300 characters or fewer' });

  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });

  const comment = await Comment.create({ post: post._id, author: req.user._id, text });
  const populated = await Comment.findById(comment._id).populate('author', 'username avatar').lean();
  res.status(201).json(populated);
});
