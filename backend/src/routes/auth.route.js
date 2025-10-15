import express from "express";
import { signup } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signup",signup)

router.get("/login",(req,res)=>{
    res.status(200).json({message:"Login endpoint"});
})

router.get("/logout",(req,res)=>{
    res.status(200).json({message:"Logout endpoint"});
})

export default router;