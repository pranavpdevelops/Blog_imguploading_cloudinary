import express from "express"

import uploads from "../middleware/upload.js"

import {
    blogupload,
    deleteBlog,
    getBlogs,
    updateBlog
} from "../controller/blogcontroller.js"

import { validatetoken } from "../middleware/token.js"

const router = express.Router()


console.log("router successful")


// ================= GET =================

// Anyone can read blogs
router.get(
    "/blogs",
    getBlogs
)


// ================= CREATE =================

// Logged-in user can create
router.post(
    "/blog",
    validatetoken,
    uploads.array("image", 3),
    blogupload
)


// ================= UPDATE =================

// Logged-in user can edit own
// Admin can edit any
router.put(
    "/blog/:id",
    validatetoken,
    uploads.array("image", 3),
    updateBlog
)


// ================= DELETE =================

// Logged-in user can delete own
// Admin can delete any
router.delete(
    "/blog/:id",
    validatetoken,
    deleteBlog
)


export default router