
const { dbHelper }=require('../helper');
const Book = require('../model/book');
module.exports={
  getAllBooks: async (next) => {
    try {
   
      const books=await Book.find({});
      return books;
    } catch (e) {
      console.error(e.toString());
      next(e);
    }
  },
  addBook:async(body, next)=>{
    try {
      const book=await dbHelper.create(Book, body, next);
      return book;
    } catch (e) {
      console.error(e.toString());
      next(e);
    }
  },

  findBookById:async(bookId, next)=>{
    try {
      const book=await dbHelper.findOne(Book,{ _id: bookId },{},next);
      return book;
    } catch (e) {
      console.error(e.toString());
      next(e);
    }
  }
};
