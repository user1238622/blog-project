const Comment = require('../models/Comment');

/* ======================
   ALL COMMENTS
====================== */
const allComments = async (req, res) => {
  try {
    const comments = await Comment.find()
      .populate('article')
      .sort({ createdAt: -1 });

    res.render('admin/comments/index', { comments });

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   APPROVE / REJECT COMMENT
====================== */
const updateCommentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    await Comment.findByIdAndUpdate(req.params.id, {
      status: status
    });

    res.redirect('/admin/comments');

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

/* ======================
   DELETE COMMENT
====================== */
const deleteComment = async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);

    res.redirect('/admin/comments');

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

module.exports = {
  allComments,
  updateCommentStatus,
  deleteComment
};