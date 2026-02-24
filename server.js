const express = require('express');
const app = express();
const port = 3000;
const path=require("path");
const methodOverride = require('method-override');
const { count } = require('console');
const mongoose = require('mongoose');
const Listing=require("./Models/init.js");
const data=require("./data.js");
const ejsmate=require("ejs-mate");
// console.log(data);
const { title } = require('process');
let MONGO_URL="mongodb://127.0.0.1:27017/Mehmaan";
main()
.then((result)=>{
    console.log(result)
}).catch((err)=>{
    console.log(err);
});
async function main() {
  await mongoose.connect(MONGO_URL);
  console.log('Connected to MongoDB');
}



// Middleware FIRST
app.use(express.urlencoded({extended:true}));
// app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.static(path.join(__dirname,"public/css")));
app.use(express.static(path.join(__dirname,"public/javascript")));
app.engine('ejs',ejsmate);

app.set("views",path.join(__dirname,"/views"));
app.set("view engine","ejs");
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
//index route
app.get("/listings",async(req,res)=>{
    let alllistings= await Listing.find({})
    res.render("listings/index.ejs",{alllistings});
})
//new route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
})
//create route
app.post("/listings",async(req,res)=>{
   let listingData = req.body.listing;
   if (!listingData.image || !listingData.image.url || listingData.image.url.trim() === " ") {
     listingData.image = { url: "https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" };
   }
   const newlisting=  new Listing(listingData);
   await newlisting.save();
   res.redirect("/listings");
})
//delete route
app.delete("/listings/:id",async(req,res)=>{
   let {id}=req.params;
   let listing= await Listing.findByIdAndDelete(id);
   console.log("this is delete lisings",listing);
   res.redirect("/listings");
})
//edit and update route
app.get("/listings/:id/edit",async(req,res)=>{
     let {id}=req.params;
     const listing= await Listing.findById(id);
     res.render("listings/edit.ejs",{listing});
     
});
app.put("/listings/:id",async(req,res)=>{
   let {id}=req.params;
   await Listing.findByIdAndUpdate(id,{...req.body.listing});
   res.redirect("/listings");
})

//show route
app.get("/listings/:id",async(req,res)=>{
  let {id}=req.params;
  const listing= await Listing.findById(id);
  console.log(listing);
  res.render("listings/show.ejs",{listing});
})

