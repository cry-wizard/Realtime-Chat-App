import express from "express";

const router = express.Router();

router.get("/signup",(req,res)=>{
    res.status(200).json({message:"Signup endpoint"});
})

router.get("/login",(req,res)=>{
    res.status(200).json({message:"Login endpoint"});
})

router.get("/logout",(req,res)=>{
    res.status(200).json({message:"Logout endpoint"});
})

export default router;