const { userService,borrowerService }=require("../services");
const bcrypt=require("bcrypt");
const {tokenHelper }=require("../helper");
module.exports={
  getLoginForm: (req,res)=>{
    res.render("form/login");
  },
  getSignUpForm: (req,res)=>{
    res.render("form/signup");
  },
  getProfile:async(req,res,next)=>{
  try {
    const userId=req.userId;
    const user=await userService.findUserByID(userId);
    const allPurchasedBooks=await borrowerService.findAllPurchasedBooks(userId, next);
    
    console.log("Purchased Books",allPurchasedBooks);

    res.render("pages/profile",{ books:allPurchasedBooks,user:{ name :user.name,batch:user.batch,email:user.email}});
  } catch(error){
    console.error("Get Profile Error",error);
    next(error);
  }
  },
  login: async (req, res, next) =>{
    try {
      const { email, password }=req.body;
      const user=await userService.findUserByEmail(email, next);
      if (!user){
        res.locals.message="User does not exist with this email";
        return res.redirect("/user/login");
      }
      const isMatch=await bcrypt.compare(password, user.password);
      if (!isMatch) {
        res.locals.message="Incorrect password";
        return res.redirect("/user/login");
      }

      const userId=user._id;
      const token=await tokenHelper.sign({ userId:userId,role:user.role }, next);

      user.token=token;
      await userService.updateUser({token},userId,next);

      res.cookie("token",token,{ httpOnly: true, maxAge: 1000 * 60 * 60 });

      return res.redirect("/user/profile");

    } catch (error) {
      console.error("Login Error",error);
      next(error);
    }
  },

  signup: async (req, res, next)=>{
    try {
      const{ email, password }=req.body;
      const existingUser=await userService.findUserByEmail(email, next);

      if (existingUser){
        res.locals.message = "User already exists";
        return res.redirect("/user/signup");
      }
      const hashedPassword=await bcrypt.hash(password, 10);
      req.body.password=hashedPassword;

      const newUser=await userService.createUser(req.body,next);
      if (newUser){
        res.locals.message="Account created successfully Please login";
        return res.redirect("/user/login");
      }
      

      res.locals.message="Signup failed.";
      return res.redirect("/user/signup");
    } catch (error) {
      console.error("Signup Error",error);
      next(error);
    }
  },
  logout: async (req, res, next)=>{
    res.cookie("token", "");
    return res.redirect("user/login");
    
    }
  };




