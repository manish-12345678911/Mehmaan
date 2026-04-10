const express=require("express");
const app=express();
const user=require("./routes/user.js");
const posts=require("./routes/post.js");
const session = require('express-session')
const flash = require('connect-flash');
const path=require("path");


app.set("views",path.join(__dirname,"/views"));
app.set("view engine","ejs");


app.use(
session({
    secret:"mysupersecretstring",
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }
})
);
app.use(flash());

app.get("/register",(req,res)=>{
    let {name="anoymanous"}=req.query;
    console.log(req.session);
    req.session.name=name;
    if(name===""){
        req.flash("error","user not registered");
    }
   else{
         req.flash("success","user registered successfully");
   }
    res.redirect("/hello")
})

app.get("/hello",(req,res)=>{
    res.locals.messages=req.flash("success");
    res.locals.errormessage=req.flash("error");
    res.render("page.ejs",{name:req.session.name});
});







// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count=1;
//     }
//     res.send(`you send a request${req.session.count}times`);
// })



// app.get("/test",(req,res)=>{
//     res.send("test successful");
// })


app.use("/user",user);
app.use("/posts",posts);

app.listen(3000,()=>{
    console.log("server is listening on port 3000");
});