const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const{authMiddleware, loggedInMiddleware}=require("../middlewares");
router.get("/login",loggedInMiddleware.loggedIn, userController.getLoginForm);
router.get("/signup",loggedInMiddleware.loggedIn,userController.getSignUpForm);
router.post("/login",loggedInMiddleware.loggedIn, userController.login);
router.post("/signup",loggedInMiddleware.loggedIn, userController.signup);
router.get("/profile",loggedInMiddleware.loggedIn,authMiddleware.auth,userController.getProfile);
router.post("/logout",loggedInMiddleware.loggedIn, userController.logout);

module.exports = router;
