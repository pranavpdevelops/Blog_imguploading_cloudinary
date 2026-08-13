
import mongoose from "mongoose"

const blogSchema = new mongoose.Schema({
        user_id:{
     type:mongoose.Schema.Types.ObjectId,
      required:true,
      
      ref:"User"
      },
    name:{
       type:String,
       trim:true,
       required:true
    },
    description:{
        type:String,
        required:true,
    },
    image:{
        type:[String],
        required:true
    }

},{
    timestamps:true
})

const blogmodel = mongoose.model("Blog",blogSchema)

export default blogmodel