const mongoose = require('mongoose');const review = require('./review');
const Review = require('./review');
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
  },
  review:[
    {
      type:mongoose.Schema.Types.ObjectId,
      ref:"Review",
    }
  ],
  owner:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
  }
});
listingschema.post("findOneAndDelete",async(listing)=>{
  if(listing){
    await Review.deleteMany({_id:{$in:listing.review}});
  }
})
const Listing=mongoose.model("Listing",listingschema);
module.exports=Listing;