const Listing=require("../Models/init.js");
//index 
module.exports.index=async(req,res)=>{
    let alllistings= await Listing.find({})
    res.render("listings/index.ejs",{alllistings});
}
//render new form creating listings
module.exports.rendernewform=(req,res)=>{
res.render("listings/new.ejs");
};
//create new lising after form summit
module.exports.createlisting=async(req,res,next)=>{
    console.log(req.file);
   let url=req.file?req.file.path:"https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60";
   let filename=req.file?req.file.filename:"default";
   const newlisting= new Listing(req.body.listing);
   newlisting.owner=req.user._id;
   newlisting.image={url,filename};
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
   let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
   if(req.file){
     let url = req.file.path;
     let filename = req.file.filename;
     listing.image = {url, filename};
     await listing.save();
   }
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