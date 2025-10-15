import jwt from 'jsonwebtoken';
import 'dotenv/config';

export const generateToken =(userId,res)=>{
    const token = jwt.sign({userId},process.env.JWT_SECRET,{
        expiresIn:'7d'
    });
    res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true, //prevent XSS attack: cross-site scripting attack
        sameSite:"strict", // CSRF attack: cross-site request forgery
        secure:process.env.NODE_ENV === 'development'? false : true, // set secure flag in production
    });

    return token;
}