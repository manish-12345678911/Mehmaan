const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js")   
const { saveRedirectUrl } = require("../middleware.js");
const reviewcontroller = require("../controllers/user.js")


router.get("/signup",reviewcontroller.signupuser);
router.post("/signup",wrapAsync(reviewcontroller.signuseraftersignup));
           //login route 
          //get the request for the login
router.get("/login",reviewcontroller.renderloginform);
         //post route for the login 
router.post('/login',saveRedirectUrl,reviewcontroller.loginuser);
        //logout section
 router.get("/logout",reviewcontroller.logoutuser);

module.exports=router;