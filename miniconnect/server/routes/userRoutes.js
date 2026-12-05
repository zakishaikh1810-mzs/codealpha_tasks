const router = require('express').Router();
const auth = require('../middleware/auth');
const { getProfile, updateProfile } = require('../controllers/userController');

router.put('/me', auth, updateProfile); // must come before '/:id'
router.get('/:id', auth, getProfile);

module.exports = router;
