const mongoose = require('mongoose');
const{bookService, fineService, borrowerService, returnService, purchaseService}=require('../services');

module.exports={
  displayBooks:async(req,res,next)=>{
    try {
      const books=await bookService.getAllBooks(next);
      res.render('pages/books',{ books, message: res.locals.message });
    } catch(e){
      console.error("Display Books Error",e);
      next(e);
    }
  },
addBookForm: (req, res) => {
  res.render('form/add-book');
},

addBook: async (req, res, next) => {
  try {
    console.log("Received data:", req.body);
    await bookService.addBook(req.body, next);
    res.redirect('/book');
  } catch (e) {
    console.error("Add Book Error:", e);
    next(e);
  }
},
  purchaseBook: async (req,res,next)=>{
    try{
      const{ bookId }=req.params;
      const userId=req.userId;
      if (!userId){
        res.locals.message = "User not logged in or userId not found";
        return res.redirect("/book");
      }
      if (!mongoose.Types.ObjectId.isValid(bookId)) {
        res.locals.message = "Invalid book ID";
        return res.redirect("/book");
      }

      const bookObjectId=new mongoose.Types.ObjectId(bookId);
      const userObjectId=new mongoose.Types.ObjectId(userId);

      const alreadyPurchased=await borrowerService.findPurchaseBookId(userObjectId,bookObjectId,next);
      if (alreadyPurchased && alreadyPurchased.active) {
        res.locals.message="User has already purchased this book";
        return res.redirect("/book");
      }

      const book=await bookService.findBookById(bookId, next);
      if(!book){
        res.locals.message="Book ID does not exist";
        return res.redirect("/book");
      }

      if(book.quantity <= 0){
        res.locals.message=`Not sufficient copies of ${book.book_name} to purchase`;
        return res.redirect("/book");
      }

      await borrowerService.purchaseBook({
        userId:userObjectId,
        bookId:bookObjectId,
        quantity:1,
        price:book.price
      }, next);

      return res.redirect(`/book/purchase-success?bookName=${encodeURIComponent(book.book_name)}&price=${book.price}`);
    } catch(e){
      console.error("Purchase Book Error", e);
      next(e);
    }
  },

  displayPurchases: async (req,res,next)=>{
    try{
      const userId=req.userId;
      if(!userId){
        res.locals.message = "User not logged in or userId not found";
        return res.redirect("/book");
      }
      const purchases = await purchaseService.findPurchasesByUser(userId, next);
      console.log("Purchases fetched:",purchases);
      res.render('pages/purchases',{ purchases });
    } catch (e) {
      next(e);
    }
  }
};
//   returnBook:async(req,res,next)=>{
//     const userId=req.userId;
//     const {bookId}=req.params;
//     const PurchasedBook=await borrowerService.findPurchaseBookId(userObjectId,bookObjectId,next);
// if(purchasedBook && !purchasedBook?.active){
//   res.locals.message="Book is already returned";
//   res.redirect("/user/profile");
// }
// const book=await bookService.findBookById(bookId, next);
//       if(!book){
//         res.locals.message="Book ID does not exist or maybe deleted";
//         return res.redirect("/user/profile");
//       }

//       delete purchasedBook._id;
//       book.active=false;

//       await borrowerService.updatedBorrowerBook(userId,bookId,this.purchaseBook,next);
//       const date1=new Date(purchasedBook.purchaseDate);
//       const date2=new Date();
//       const diffTime=Math.abs(date2-date1);
//      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
// await returnService.returnBook({userId,bookId},next);

// if(diffDays<=7){
//   await fineService.createFine({userId},next);
//   res.redirect("/user/profile");

// }
// const getTotalFine=(diffDays/7)*10;
// await fineService.createFine({userId,amount:getTotalFine},next);
//   res.redirect("/user/profile");

// }
// };
