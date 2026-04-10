const express=require("express");
const router=express.Router();
//posts
//index routes for the posts
router.get("/",(req,res)=>{
    res.send("get for the posts");

})
//show post
router.get("/:id",(req,res)=>{
    res.send("get for the post id");
})
module.exports=router;