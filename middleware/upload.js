import multer from "multer"
import cloudinary from "../config/cloudinary.js"
import {CloudinaryStorage} from "multer-storage-cloudinary"

const storage = new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:"blog uploads"  
    }
})

const uploads = multer({storage})

export default uploads