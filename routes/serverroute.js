import express from "express"
import rout from "./authrotes.js"
import router from "./blogroute.js"



const route = express.Router()

route.use("/user",rout)
route.use("/create",router)

export default route