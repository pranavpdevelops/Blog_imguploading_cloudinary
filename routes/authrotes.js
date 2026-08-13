import express from "express";
import { current, login, register } from "../controller/authcontroller.js";
import  {validatetoken}  from "../middleware/token.js";

const rout = express.Router()

rout.post("/register",register)
rout.post("/login",login)
rout.get("/current", validatetoken,current)
console.log("register rout")
export default rout