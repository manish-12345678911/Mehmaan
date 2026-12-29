const express=require("express");
const router=express.Router();
const Listing=require("../Models/init.js");
const wrapAsync=require("../utils/wrapAsync.js")
const ExpressError=require("../utils/ExpressError.js")
const {listingSchema}=require("../Schema.js");
const {isLoggedIn}=require("../middleware.js");
const {isOwner}=require("../middleware.js");
const listingcontroller = require("../controllers/listings.js")
const multer  = require('multer')
const {storage}=require("../cloudConfig.js");
const upload = multer({storage});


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
router.get("/",wrapAsync(listingcontroller.index));
//new route
router.get("/new",isLoggedIn,listingcontroller.rendernewform);
//create route
router.post("/",isLoggedIn, upload.single('listing[image]'), validateListing, wrapAsync(listingcontroller.createlisting));
//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingcontroller.deletelisings));
//edit and update route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingcontroller.editlistings));
router.put("/:id",isLoggedIn,isOwner, upload.single('listing[image]'), validateListing, wrapAsync(listingcontroller.updatelistings));
//show route
router.get("/:id",wrapAsync(listingcontroller.showlistings));
module.exports=router;