const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/postController');

router.get('/', auth, c.getPosts);
router.post('/', auth, c.createPost);
router.delete('/:id', auth, c.deletePost);
router.put('/:id/like', auth, c.toggleLike);
router.post('/:id/comments', auth, c.addComment);

module.exports = router;
