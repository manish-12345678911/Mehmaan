const Listing=require("../Models/init.js");
const Review = require('../Models/review.js');
//show review on the page
module.exports.showreview=async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newreview = new Review(req.body.review);
  newreview.author=req.user._id;
  listing.review.push(newreview);
  await newreview.save();
  await listing.save();
  req.flash("success","new review created");
  res.redirect(`/listings/${listing._id}`);
};
//delete the review from the page
module.exports.deletereview=async (req, res) => {
  let { id, reviewId } = req.params;
  console.log(id, reviewId);
  await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
  let result = await Review.findByIdAndDelete(reviewId);
  console.log(result);
   req.flash("success","review are deleted");
  res.redirect(`/listings/${id}`);

}
