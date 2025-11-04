const PurchaseModel=require('../model/purchase.model');
module.exports = {
  purchaseBook: async (purchaseData, next) => {
    try {
      const purchase = new PurchaseModel({
        userId: purchaseData.userId,
        bookId: purchaseData.bookId,
        quantity: purchaseData.quantity || 1,
        price: purchaseData.price,
        purchaseDate: new Date()
      });
      return await purchase.save();
    } catch (e) {
      console.error("Purchase Service Error:", e);
      next(e);
    }
  },

  findPurchasesByUser: async(userId, next) => {
    try {
      return await PurchaseModel.find({ userId })
        .populate('bookId')
        .exec();
    } catch (e) {
      console.error("Find Purchases Error", e);
      next(e);
    }
  },

  findPurchaseBookId: async(userId, bookId, next)=>{
    try {
      return await PurchaseModel.findOne({ userId,bookId,active: true }).exec();
    } catch (e) {
      console.error("Find Purchase Book Error:", e);
      next(e);
    }
  }
};
