import express from"express"
import uploads from "../middleware/upload.js"
import { blogupload } from "../controller/blogcontroller.js"
const router = express.Router()

console.log("router successfull")
router.post("/blog",uploads.array("image",3),blogupload)

export default router