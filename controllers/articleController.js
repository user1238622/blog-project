const Category = require('../models/Category');
const newsModel = require('../models/News');
const fs = require('fs');
const path = require('path');

/* ======================
   ALL ARTICLES
====================== */
const allArticle = async (req, res) => {
  try {
    // 🔥 FIX: populate category for proper name display
    const articles = await newsModel.find().populate('category');

    res.render('admin/articles', { articles });
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   ADD ARTICLE PAGE
====================== */
const addArticlePage = async (req, res) => {
  try {
    const categories = await Category.find();

    res.render('admin/articles/create', { categories });
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   ADD ARTICLE (SAVE)
====================== */
const addArticle = async (req, res) => {
  try {
    const article = new newsModel({
      title: req.body.title,
      content: req.body.content,
      category: req.body.category,
      image: req.file ? req.file.filename : null,

     
    });

    await article.save();

    res.redirect('/admin/article');

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   UPDATE ARTICLE PAGE
====================== */
const updateArticlePage = async (req, res) => {
  try {
    const article = await newsModel.findById(req.params.id);
    const categories = await Category.find();

    if (!article) {
      return res.status(404).send("Article not found");
    }

    res.render("admin/articles/update", {
      article,
      categories
    });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   UPDATE ARTICLE (SAVE)
====================== */
const updateArticle = async (req, res) => {
  try {
    const article = await newsModel.findById(req.params.id);

    if (!article) {
      return res.status(404).send("Article not found");
    }

    console.log(req.body); // check

    article.title = req.body.title;
    article.content = req.body.content;
    article.category = req.body.category;

    if (req.file) {
      article.image = req.file.filename;
    }

    await article.save();

    res.redirect('/admin/article');

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   DELETE ARTICLE
====================== */
const deleteArticle = async (req, res) => {
  try {
    const article = await newsModel.findById(req.params.id);

    if (!article) {
      return res.status(404).send("Article not found");
    }

    // delete image file
    if (article.image) {
      const imagePath = path.join(__dirname, '../public/uploads/', article.image);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await newsModel.findByIdAndDelete(req.params.id);

    res.redirect('/admin/article');

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

module.exports = {
  allArticle,
  addArticlePage,
  addArticle,
  updateArticlePage,
  updateArticle,
  deleteArticle
};