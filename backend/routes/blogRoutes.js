const express = require('express');
const router = express.Router();

const {
    createBlog,
    getPublicBlogs
} = require('../controllers/blogController');

router.post('/', createBlog);
router.get('/readable', getPublicBlogs);

module.exports = router;
        