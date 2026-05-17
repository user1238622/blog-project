const Category = require('../models/Category');
const newsModel = require('../models/News');

/* =========================
   SHOW ALL CATEGORIES
========================= */
const allCategory = async (req, res) => {
  try {
    const categories = await Category.find();

    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const articleCount = await newsModel.countDocuments({ category: cat._id });

        return {
          ...cat._doc,
          articleCount
        };
      })
    );

    res.render('admin/categories', { categories: categoriesWithCount });
  } catch (error) {
    console.log(error);
  }
};
/* =========================
   ADD CATEGORY PAGE
========================= */
const addCategoryPage = async (req, res) => {
  res.render('admin/categories/create');
};

/* =========================
   ADD CATEGORY (SAVE)
========================= */
const addCategory = async (req, res) => {
  try {
    console.log(req.body);

    const { name, description } = req.body;

    const category = new Category({
      name,
      description
    });

    await category.save();

    res.redirect('/admin/category');
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* =========================
   UPDATE CATEGORY PAGE
========================= */
const updateCategoryPage = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    res.render('admin/categories/update', { category });
  } catch (error) {
    console.log(error);
  }
};

/* =========================
   UPDATE CATEGORY (SAVE)
========================= */
const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    await Category.findByIdAndUpdate(req.params.id, {
      name,
      description
    });

    res.redirect('/admin/category');
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* =========================
   DELETE CATEGORY
========================= */
const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);

    res.redirect('/admin/category');
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

module.exports = {
  allCategory,
  addCategoryPage,
  addCategory,
  updateCategoryPage,
  updateCategory,
  deleteCategory
};