const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../Models/init.js");
const Review = require('../Models/review.js');
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js")
const { reviewSchema } = require("../Schema.js");
const {isLoggedIn,reviewOwner}=require("../middleware.js");
//joi validation for the  schmea for the rating
const validateReview = (req, res, next) => {
  console.log(req.body);
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};



//reviews routes
//Post Route
router.post("/",isLoggedIn, validateReview, wrapAsync(async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newreview = new Review(req.body.review);
  newreview.author=req.user._id;
  listing.review.push(newreview);
  await newreview.save();
  await listing.save();
  req.flash("success","new review created");
  res.redirect(`/listings/${listing._id}`);
})
);

//deltet route for the  
router.delete("/:reviewId",isLoggedIn,reviewOwner, wrapAsync(async (req, res) => {
  let { id, reviewId } = req.params;
  console.log(id, reviewId);
  await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
  let result = await Review.findByIdAndDelete(reviewId);
  console.log(result);
   req.flash("success","review are deleted");
  res.redirect(`/listings/${id}`);

}))
module.exports = router;