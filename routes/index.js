
const express = require("express");
const router = express.Router();
const bookRoute = require("./book");
const userRoute = require("./user.route");
const {userModel,bookModel}=require("../model");

router.get('/', async (req, res, next) => {
  try {
    const user_count=await userModel.countDocuments();
    const book_count=await bookModel.countDocuments();
    const genres=await bookModel.distinct("genres");

    res.render('index', {
      title: 'Library Management System',
      user_count,
      book_count,
      genre_count: genres.length
    });
  } catch (err) {
    console.error("Error in home route", err);
    next(err);
  }
});

router.use('/book', bookRoute);
router.use('/user', userRoute);

module.exports = router;
