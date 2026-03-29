const express = require('express');
const router = express.Router();
const { getUsers, getUserProfile, getHistory, addHistory } = require('../controllers/userController');

router.get('/', getUsers);
router.get('/profile', getUserProfile);
router.route('/history').get(getHistory).post(addHistory);

module.exports = router;
