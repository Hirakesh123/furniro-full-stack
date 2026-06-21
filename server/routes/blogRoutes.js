const express = require('express');
const router = express.Router();
const {
  getBlogs,
  getBlogById,
  getRecentBlogs,
  getCategories
} = require('../controllers/blogController');

router.get('/', getBlogs);
router.get('/recent', getRecentBlogs);
router.get('/categories', getCategories);
router.get('/:id', getBlogById);

module.exports = router;