const express=require("express");
const router=express.Router();


//for the users
//index routes for the user
router.get("/",(req,res)=>{
    res.send("get for the user");

})
//show post
router.get("/:id",(req,res)=>{
    res.send("get for the user id");
})

module.exports=router;