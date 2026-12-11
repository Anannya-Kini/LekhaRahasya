const Blog = require('../models/Blog');

// Create a new blog
const createBlog = async (req, res) => {
    try {
        const { userId, title, content, qrCodeData, isPrivate } = req.body;

        if (!userId || !title || !content) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const newBlog = new Blog({ userId, title, content, qrCodeData, isPrivate });
        await newBlog.save();

        res.status(201).json({ message: 'Blog saved successfully' });
    } catch (err) {
        console.error('❌ Blog creation error:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

// Get all public blogs
const getPublicBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ isPrivate: false }).sort({ createdAt: -1 });
        res.json(blogs);
    } catch (err) {
        console.error('❌ Error fetching blogs:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = {
    createBlog,
    getPublicBlogs
};
