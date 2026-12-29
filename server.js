require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const path=require("path");
const methodOverride = require('method-override');
const { count } = require('console');
const mongoose = require('mongoose');
const data=require("./data.js");
const ejsmate=require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js")
const listings=require("./routes/listings.js");
const review=require("./routes/review.js");
const session = require('express-session')
const MongoStore = require('connect-mongo').default;
const flash = require('connect-flash');
const User=require("./Models/user.js"); 
const passport=require("passport");//passport
const LocalStrategy=require("passport-local");                                   
const userrouter=require("./routes/user.js");    

                                
// let MONGO_URL="mongodb://127.0.0.1:27017/Mehmaan";
const db_url=process.env.ATLAS_DB_URL;
const sessionSecret=process.env.SESSION_SECRET;
if (!sessionSecret) {
  throw new Error("SESSION_SECRET environment variable is required");
}
async function main() {
  await mongoose.connect(db_url);
  console.log('Connected to MongoDB');
}



// Middleware FIRST
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.static(path.join(__dirname,"public/css")));
app.use(express.static(path.join(__dirname,"public/javascript")));
app.engine('ejs',ejsmate);
app.set("views",path.join(__dirname,"/views"));
app.set("view engine","ejs");

const store=MongoStore.create({
mongoUrl:db_url,
crypto:{
  secret:sessionSecret
},
touchAfter:24*3600,
})
store.on("error",(err)=>{
  console.log("error in the mongostore",err);
})
//session implementations
const sessionOptions={
    store:store,
    secret:sessionSecret,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }
}

app.use(session(sessionOptions));
app.use(flash());
  //passport  middleware code
app.use(passport.initialize());
app.use(passport.session());
  //passport strategey code 
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



// Start server only after DB is connected
main()
  .then(() => {
    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });


 
//flash middlerware for the new listing created
 app.use((req,res,next)=>{
   res.locals.success=req.flash("success");
   res.locals.error=req.flash("error");
   res.locals.currUser=req.user;
       next();
     })

//route mounting for listing and review
app.use("/listings",listings);
app.use("/listings/:id/reviews",review);
app.use("/",userrouter);

//demouser route
// app.get("/demouser",async(req,res)=>{
//   let fakeUser=new User({
//     email:"student@gmail.com",
//     username:"delta-student",
//   });
//   let registeredUser=await User.register(fakeUser,"helloworld");
//   console.log(registeredUser);
//   res.send(registeredUser);
// })






 //page not found middlerware
app.use((req,res,next)=>{
  next(new ExpressError(404,"page Not found"));
})


//custom error handler
app.use((err, req, res, next) => {
  console.log("this is first middleware");
let{status=500,message="some error"}=err;
res.render("listings/error.ejs",{message})

})