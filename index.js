
const express = require('express');
const router = express.Router();
const { bookController } = require('../../controllers');
const { authMiddleware, authorizationMiddleware, loggedInMiddleware } = require('../../middlewares');
router.get('/add-book', bookController.addBookForm);
router.post('/add-book', bookController.addBook);
router.get('/', loggedInMiddleware.loggedIn, bookController.displayBooks);
router.post('/purchase/:bookId', loggedInMiddleware.loggedIn, authMiddleware.auth, bookController.purchaseBook);
router.get('/purchases', loggedInMiddleware.loggedIn, authMiddleware.auth, bookController.displayPurchases);
router.get('/purchase-success', loggedInMiddleware.loggedIn, authMiddleware.auth, (req, res) => {
  const { bookName, price } = req.query;
  res.render('pages/purchase-success', { bookName, price });
});

module.exports = router;
