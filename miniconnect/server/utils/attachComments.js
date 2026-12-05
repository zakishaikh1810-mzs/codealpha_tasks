const Comment = require('../models/Comment');

// Takes plain post objects and adds a `comments` array to each
module.exports = async function attachComments(posts) {
  const comments = await Comment.find({ post: { $in: posts.map((p) => p._id) } })
    .sort({ createdAt: 1 })
    .populate('author', 'username avatar')
    .lean();
  return posts.map((p) => ({
    ...p,
    comments: comments.filter((c) => String(c.post) === String(p._id)),
  }));
};
