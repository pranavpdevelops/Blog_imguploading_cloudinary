import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minLength:[8,"min letters 8"]
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "admin"
    }
},
{timestamps:true}
)
const user = mongoose.model("user",userSchema)
export default user