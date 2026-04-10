const express=require("express");
const router=express.Router();
const Listing=require("../Models/init.js");
const wrapAsync=require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js")
const {listingSchema}=require("../Schema.js");
const {isLoggedIn}=require("../middleware.js");
const {isOwner}=require("../middleware.js");


//joi validation for the  schmea for the listing
   const validateListing = (req, res, next) => {
    console.log(req.body);
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};











//index route
router.get("/",wrapAsync(async(req,res)=>{
    let alllistings= await Listing.find({})
    res.render("listings/index.ejs",{alllistings});
}))
//new route
router.get("/new",isLoggedIn,(req,res)=>{
    res.render("listings/new.ejs");
})
//create route
router.post("/",validateListing,wrapAsync(async(req,res,next)=>{

   if (!req.body.listing.image || !req.body.listing.image.url || req.body.listing.image.url.trim() === " ") {
     req.body.listing.image = { url: "https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" };
   }
   const newlisting=  new Listing(req.body.listing);
   newlisting.owner=req.user._id;
   await newlisting.save();
   req.flash("success","new listing created");
   res.redirect("/listings");
}))
//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
   let {id}=req.params;
   let listing= await Listing.findByIdAndDelete(id);
   console.log("this is delete lisings",listing);
   req.flash("success"," listing deleted");
   res.redirect("/listings");
}))
//edit and update route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
     let {id}=req.params;
     const listing= await Listing.findById(id);
     res.render("listings/edit.ejs",{listing});
     
}));
router.put("/:id",isLoggedIn,isOwner,validateListing, wrapAsync(async(req,res)=>{
   let {id}=req.params;
   await Listing.findByIdAndUpdate(id,{...req.body.listing});
   req.flash("success","listing updated");
   res.redirect(`/listings/${id}`);
}))

//show route
router.get("/:id",wrapAsync(async(req,res)=>{
  let {id}=req.params;
  const listing= await Listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
  if(!listing){
    req.flash("error","listing you searched are being deleted");
    return res.redirect("/listings");
  }
  console.log(listing);
  res.render("listings/show.ejs",{listing});
}))


module.exports=router;