const express = require('express');
const router = express.Router();
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// controllers
const articleController = require('../controllers/articleController');
const categoryController = require('../controllers/categoryController');
const commentController = require('../controllers/commentController');
const UserController = require('../controllers/userController');

/* =======================
   LOGIN ROUTES
======================= */
router.get('/', UserController.loginPage);
router.post('/index', UserController.adminLogin);
router.get('/logout', UserController.logout);
router.get('/dashboard', UserController.dashboard);
router.get('/settings', UserController.settings);
router.post('/save-settings', UserController.saveSettings);

/* =======================
   USER ROUTES
======================= */
router.get('/users', UserController.allUser);
router.get('/add-user', UserController.addUserPage);
router.post('/add-user', UserController.addUser);
router.get('/update-user/:id', UserController.updateUserPage);
router.post('/update-user/:id', UserController.updateUser);
router.get('/delete-user/:id', UserController.deleteUser);

/* =======================
   CATEGORY ROUTES
======================= */
router.get('/category', categoryController.allCategory);
router.get('/add-category', categoryController.addCategoryPage);
router.post('/add-category', categoryController.addCategory);
router.get('/update-category/:id', categoryController.updateCategoryPage);
router.post('/update-category/:id', categoryController.updateCategory);
router.get('/delete-category/:id', categoryController.deleteCategory);

/* =======================
   ARTICLE ROUTES
======================= */
router.get('/article', articleController.allArticle);
router.get('/add-article', articleController.addArticlePage);
router.post('/add-article', upload.single('image'), articleController.addArticle);
router.get('/update-article/:id', articleController.updateArticlePage);
router.post('/update-article/:id', upload.single('image'), articleController.updateArticle);
router.get('/delete-article/:id', articleController.deleteArticle);

/* =======================
   COMMENT ROUTES
======================= */
router.get('/comments', commentController.allComments);

router.post('/update-comment-status/:id', commentController.updateCommentStatus);

router.get('/delete-comment/:id', commentController.deleteComment);

/* ======================= */
module.exports = router;