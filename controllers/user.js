const User=require("../Models/user.js"); 
const passport=require("passport");
//it render the form for the signup
module.exports.signupuser=(req,res)=>{
    res.render("users/signup.ejs");
};
//sign up the user 
module.exports.signuseraftersignup=async(req,res)=>{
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
};
//provide the login form the users
module.exports.renderloginform=(req,res)=>{
    res.render("users/login.ejs");
};
//login the user after summiting the login form
module.exports.loginuser=[
   passport.authenticate('local', { failureRedirect: '/login',failureFlash:true }),
   async(req, res)=>{
   req.flash("success","welcome back to the wanderlust project");
   let redirectUrl=res.locals.redirectUrl||"/listings";
   res.redirect(redirectUrl);
}];
//button for the logout the user
module.exports.logoutuser=(req,res,next)=>{
    req.logout((err)=>{
       if(err){
        next(err);
       }
    req.flash("success","you are logged out!");
    res.redirect("/listings");
 })
 }