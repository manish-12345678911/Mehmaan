const mongoose = require('mongoose');
const imageSchema = new mongoose.Schema({
  filename: { type: String, default: "listingimage" },
  url: { 
    type: String, 
    default: "https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"
  }
});
const  listingschema= new mongoose.Schema({
  title:{
   type: String,
   required:true,
  },
  description:{
    type: String
  },
  image: imageSchema,
  price:{
    type: Number
  },
  location:{
    type: String
  },
  country:{
    type: String
  }
});
const Listing=mongoose.model("Listing",listingschema);
module.exports=Listing;