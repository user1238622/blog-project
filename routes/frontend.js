// const express = require('express');
// const router = express.Router();

// 1st way to import
// const  {
//   index,
//   articleByCategories,
//   singleArticle,
//   search,
//   author,
//   addComment
// } = require('../controllers/siteController')

// router.get('/',index);
// router.get('/category/:name',articleByCategories);
// router.get('/single/:id',singleArticle);
// router.get('/search',search);
// router.get('/author/:name',author);
// router.post('/single/:id/comment',addComment);



// module.exports = router;

// ===================================

const express = require('express');
const router = express.Router();

const frontendController = require('../controllers/frontendController');

/* ======================
   HOME PAGE
====================== */
router.get('/', frontendController.homePage);

/* ======================
   SINGLE ARTICLE PAGE
====================== */
router.get('/article/:id', frontendController.singleArticle);

/* ======================
   ADD COMMENT
====================== */
router.post('/add-comment/:id', frontendController.addComment);
router.get('/category/:id', frontendController.categoryArticles);
router.get('/search', frontendController.searchArticles);
router.get('/contact', frontendController.contactPage);

module.exports = router;