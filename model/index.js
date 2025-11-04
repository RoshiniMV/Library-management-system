const bookModel = require("./book");
const userModel = require("./user.model");
const fineModel = require("./fine.model");
const borrowerModel = require("./borrower.model");
const returnModel = require("./return.model");
const purchaseModel=require("./purchase.model");

module.exports = {
  bookModel,
  returnModel,
  borrowerModel,
  fineModel,
  userModel,
  purchaseModel
};
