
const { borrowerModel }=require('../model');
const {dbHelper} = require('../helper');
const { update } = require('../helper/db.helper');
const { findPurchasesByUser } = require('./purchase.service');
const {findByIdAndUpdate} = require('../model/user.model');

module.exports={
  purchaseBook: async (body, next)=>{
    try {
      const borrower=await dbHelper.create(borrowerModel, body, next);
      return borrower;
    } catch (e) {
      console.error("Error in purchaseBook", e.toString());
      next(e);
    }
  },
  findPurchaseBookId:async(userId, bookId, next) => {
    try {
      return await dbHelper.findOne(
        borrowerModel,
        { userId: userId, bookId: bookId },
        { populate: 'bookId' },
        next
      );
    } catch (e) {
      console.error("Error in findPurchaseBookId", e.toString());
      next(e);
    }
  },

  findAllPurchasedBooks: async (userId, next) => {
    try {
      return await dbHelper.findAll(
        borrowerModel,
        { userId, active: true },
        { populate: 'bookId' },
        next
      );
    } catch (e) {
      console.error("Error in findAllPurchasedBooks", e.toString());
      next(e);
    }
  }
};





  // updatedBorrowerBook:async(userId,bookId,body,next)=>{
  //   try {
  //     return await dbHelper.update(
  //       borrowerModel,
  //       {userId,bookId},
  //       body,
  //       next
  //     );
  //   } catch (e) {
  //     console.error("Error in updatedBorrowerBook", e.toString());
  //     next(e);
  //   }
  // }

