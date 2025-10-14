import express from "express";

const router = express.Router();

router.get("/send",(req,res)=>{
    res.status(200).send("Message Sent");
})

export default router;