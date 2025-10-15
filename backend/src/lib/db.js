import mongoose from "mongoose"
import "dotenv/config"

export const connectDB = async ()=>{
    try {
        const conn=await mongoose.connect(process.env.MONGO_URL)
        console.log("DB connected :", conn.connection.host)
    } catch (error) {
        console.log("Error connection to MONGODB:",error)
        process.exit(1)
    }
}