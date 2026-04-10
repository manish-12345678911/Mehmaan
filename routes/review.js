const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../Models/init.js");
const Review = require('../Models/review.js');
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js")
const { reviewSchema } = require("../Schema.js");
const {isLoggedIn,reviewOwner}=require("../middleware.js");
const reviewcontroller = require("../controllers/review.js")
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
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewcontroller.showreview));
//deltet route for the  
router.delete("/:reviewId",isLoggedIn,reviewOwner, wrapAsync(reviewcontroller.deletereview));
module.exports = router;