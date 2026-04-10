const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js")
const User=require("../Models/user.js");  
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");
router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
})
router.post("/signup",wrapAsync(async(req,res)=>{
    try{
    let {username,email,password}=req.body;
    const newUser=new User({email,username});
    const registerUser=await User.register(newUser,password);
    console.log(registerUser);
    //code for userlogin just signup
    req.login(registerUser,(err)=>{
        if(err){
            return next(err);
        }
    req.flash("success","welcome to the Mehmaan");
    res.redirect("/listings");
    })
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}));
     //login route 
          //get the request for the login
router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
})
         //post route for the login 
   router.post('/login',saveRedirectUrl,
   passport.authenticate('local', { failureRedirect: '/login',failureFlash:true }),
   async(req, res)=>{
   req.flash("success","welcome back to the wanderlust project");
   let redirectUrl=res.locals.redirectUrl||"/listings";
   res.redirect(redirectUrl);
   
  });
 //logout section
 router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
       if(err){
        next(err);
       }
    req.flash("success","you are logged out!");
    res.redirect("/listings");
 })
 })

module.exports=router;