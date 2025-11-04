const bookService=require('./book.service');
const userService=require("./user.service");
const fineService=require("./fine.service");
const borrowerService =require("./borrower.service");
const returnService=require("./return.service");
const purchaseService=require("./purchase.service");
module.exports={
    bookService,
    userService,
    fineService,
    borrowerService,
    returnService,
    purchaseService

}