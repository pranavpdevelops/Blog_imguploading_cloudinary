import express from"express"
import uploads from "../middleware/upload.js"
import { blogupload, getBlogs } from "../controller/blogcontroller.js"
import { validatetoken } from "../middleware/token.js"
// import { isAdmin } from "../middleware/admin.js"
const router = express.Router()

console.log("router successfull")


router.post("/blog",validatetoken,uploads.array("image",3),blogupload)
router.get("/blogs",getBlogs )

export default router