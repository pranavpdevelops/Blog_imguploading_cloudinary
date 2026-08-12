import mongoose from "mongoose"
import dotenv from "dotenv"
dotenv.config()

 export const connectdb = async()=>{
    try {
      const connect = await mongoose.connect(process.env.DB_FILE)
      console.log ("db connected")
        
    } catch (error) {
          console.log(error,"db not connected")
    }
}