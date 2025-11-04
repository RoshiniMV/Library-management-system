const authMiddleware=require("./auth.middleware");
const authorizationMiddleware=require("./authorization.middleware");
const loggedInMiddleware=require("./loggedIn.middleware");
module.exports={
    authMiddleware,
    authorizationMiddleware,
    loggedInMiddleware
}