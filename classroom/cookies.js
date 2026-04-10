const express=require("express");
const app=express();
const cookieParser = require('cookie-parser');
app.use(cookieParser("secret"));
          
            //set cookie

app.get("/setcookies",(req,res)=>{
    res.cookie("greet","namaste");
    res.cookie("madeIN","india");
    res.send("sent you some cookies");

})
          //accessing the cookies in the another routes
app.get("/",(req,res)=>{
    console.dir(req.cookies);
    res.send("hii i am root");
})
           //signed cookies
    app.get("/getsignedcookie",(req,res)=>{
        res.cookie("name","manish",{signed:true});
        res.cookie("country","india",{signed:true});
        res.send("you get the signed cookie");
    })
        //verfiy for the signed cookie
    app.get("/verify",(req,res)=>{
        console.log(req.signedCookies);
    })