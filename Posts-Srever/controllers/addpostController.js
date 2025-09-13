const { postsData } = require('../models/posts');
const jwt = require('jsonwebtoken');
const addnewPost = async (req, res) => {
    try {
        const { username, title, description, comment } = req.body;
        if (!username || !title || !description || !comment) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const newPost = new postsData({
            username,
            title,
            description,
            comment,
        });
        await newPost.save();
        res.status(201).json(newPost);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { addnewPost };