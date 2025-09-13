const { groupsData } = require("../models/groups");
const mongoose = require("mongoose");

const creategroup = async (req, res) => {
	try {
		const { username, title, description, posts } = req.body;
		if (!username || !title || !description || !posts) {
			return res.status(400).json({ error: "All fields are required" });
		}
        if (posts.length === 0) {
            return res.status(400).json({ error: "Cannot create group with empty post" });
        }
        if (!mongoose.Types.ObjectId.isValid(posts)) {
            return res.status(400).json({ error: "Post ID is not valid" });
        }
        // Create Group
		const newGroup = new groupsData({
			username,
			title,
            description,
            posts
		});
		await newGroup.save();
		res.status(201).json(newGroup);
	} catch (error) {
		console.error(error);
		res.status(500).json({ error: error.message });
	}
};

module.exports = { creategroup };