const Listing=require("../Models/init.js");
//index 
module.exports.index=async(req,res)=>{
    let alllistings= await Listing.find({})
    res.render("listings/index.ejs",{alllistings});
}
//render new for creating listings
module.exports.rendernewform=(req,res)=>{
res.render("listings/new.ejs");
};
//create new lising after form summit
module.exports.createlisting=async(req,res,next)=>{

   if (!req.body.listing.image || !req.body.listing.image.url || req.body.listing.image.url.trim() === " ") {
     req.body.listing.image = { url: "https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" };
   }
   const newlisting=  new Listing(req.body.listing);
   newlisting.owner=req.user._id;
   await newlisting.save();
   req.flash("success","new listing created");
   res.redirect("/listings");
};
//delete listings 
module.exports.deletelisings=async(req,res)=>{
   let {id}=req.params;
   let listing= await Listing.findByIdAndDelete(id);
   console.log("this is delete lisings",listing);
   req.flash("success"," listing deleted");
   res.redirect("/listings");
}
//to edit the listings it render the form
module.exports.editlistings=async(req,res)=>{
     let {id}=req.params;
     const listing= await Listing.findById(id);
     res.render("listings/edit.ejs",{listing});
     
};
//to update after editing the listing data
module.exports.updatelistings=async(req,res)=>{
   let {id}=req.params;
   await Listing.findByIdAndUpdate(id,{...req.body.listing});
   req.flash("success","listing updated");
   res.redirect(`/listings/${id}`);
};
//show the specific listings on the basis of id
module.exports.showlistings=async(req,res)=>{
  let {id}=req.params;
  const listing= await Listing.findById(id).populate({path:"review",populate:{path:"author"}}).populate("owner");
  if(!listing){
    req.flash("error","listing you searched are being deleted");
    return res.redirect("/listings");
  }
  console.log(listing);
  res.render("listings/show.ejs",{listing});
};