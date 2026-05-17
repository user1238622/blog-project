const newsModel = require('../models/News');
const Category = require('../models/Category');
const commentModel = require('../models/Comment');

/* ======================
   HOME PAGE
====================== */
const homePage = async (req, res) => {
  try {
    const articles = await newsModel.find()
      .populate('category')
      .sort({ createdAt: -1 });

    const categories = await Category.find();

    const recentPosts = await newsModel.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.render('frontend/index', {
      articles,
      categories,
      recentPosts
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};
/* ======================
   SINGLE ARTICLE PAGE
====================== */
const singleArticle = async (req, res) => {
  try {
    const article = await newsModel.findById(req.params.id)
      .populate('category');

    const comments = await commentModel.find({
      article: req.params.id,
      status: 'approved'
    });

    const categories = await Category.find();

    const recentPosts = await newsModel.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const relatedArticles = await newsModel.find({
      category: article.category._id,
      _id: { $ne: article._id }
    }).limit(3);

    res.render('frontend/single', {
      article,
      comments,
      categories,
      recentPosts,
      relatedArticles
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   ADD COMMENT
====================== */
const addComment = async (req, res) => {
  try {
    await commentModel.create({
      article: req.params.id,
      name: req.body.name,
      email: req.body.email,
      content: req.body.content
    });

    res.redirect('/article/' + req.params.id);

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   CATEGORY WISE ARTICLES
====================== */
const categoryArticles = async (req, res) => {
  try {
    const articles = await newsModel.find({
      category: req.params.id
    }).populate('category');

    const categories = await Category.find();

    const recentPosts = await newsModel.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.render('frontend/index', {
      articles,
      categories,
      recentPosts
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   SEARCH ARTICLES
====================== */
const searchArticles = async (req, res) => {
  try {
    const searchText = req.query.search || "";

    const articles = await newsModel.find({
      title: { $regex: searchText, $options: "i" }
    }).populate("category");

    const categories = await Category.find();

    const recentPosts = await newsModel.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.render("frontend/index", {
      articles,
      categories,
      recentPosts
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};
const contactPage = async (req, res) => {
  try {
    const categories = await Category.find();

    const recentPosts = await newsModel.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.render('frontend/contact', {
      categories,
      recentPosts
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};
/* ======================
   EXPORTS
====================== */
module.exports = {
  homePage,
  singleArticle,
  addComment,
  categoryArticles,
  searchArticles,
  contactPage
};