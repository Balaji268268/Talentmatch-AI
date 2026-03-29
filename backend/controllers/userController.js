const User = require('../models/User');

// @desc    Get all users
// @route   GET /api/users
const getUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user profile (mocking a single user for now)
// @route   GET /api/users/profile
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findOne({}); // Just get the first user for demo
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add to history
// @route   POST /api/users/history
const addHistory = async (req, res) => {
    try {
        const { action, details } = req.body;
        const user = await User.findOne({});
        if (user) {
            user.history.unshift({ action, details });
            await user.save();
            res.status(201).json(user.history[0]);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get history
// @route   GET /api/users/history
const getHistory = async (req, res) => {
    try {
        const user = await User.findOne({});
        if (user) {
            res.json(user.history);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getUsers, getUserProfile, addHistory, getHistory };
