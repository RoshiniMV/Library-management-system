const { borrowerModel,returnModel } = require('../model');
const { dbHelper } = require('../helper');
module.exports = {
  returnBook: async (body, next) => {
    try {
      const returned = await dbHelper.create(borrowerModel, body, next);
      return returned;
    } catch (e) {
      console.error(e.toString());
      next(e);
    }
  },

  findReturnBookId: async (userId, bookId, next)=>{
    try {
      return await dbHelper.findOne(returnModel,{ userId, bookId }, {}, next);
    } catch (e) {
      console.log(e.toString());
      next(e);
    }
  }
};


