const Review = require('./Models/review.js');
const Listing=require("./Models/init.js");
module.exports.isLoggedIn=(req,res,next)=>{
    console.log(req);
    if(!req.isAuthenticated()){
      req.session.redirectUrl=req.originalUrl;
      req.flash("error","you must be logged In! ")
      return res.redirect("/login")
    }
    next()
}
module.exports.saveRedirectUrl=(req,res,next)=>{
  if(req.session.redirectUrl){
    res.locals.redirectUrl=req.session.redirectUrl;
  }
  next();
};
module.exports.isOwner=async(req,res,next)=>{
   let {id}=req.params;
   let listing=await Listing.findById(id);
   if(!listing.owner.equals(res.locals.currUser._id)){
    req.flash("error","you are not the owner of this lisings");
    return res.redirect(`/listings/${id}`);
}
next();
}

//reviewowner middleware
module.exports.reviewOwner=async(req,res,next)=>{
   let {id}=req.params;
   let {reviewId}=req.params;
   let review=await Review.findById(reviewId);
   if(!review.author.equals(res.locals.currUser._id)){
    req.flash("error","you are not the owner of this review");
    return res.redirect(`/listings/${id}`);
}
next();
}