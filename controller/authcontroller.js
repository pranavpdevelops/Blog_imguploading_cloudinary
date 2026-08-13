import user from "../models/authmodel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"


export const register=async(req ,res)=>{
  console.log("register controller")
    try {
       
     const{username,email,password}=req.body

    if(!username||!email||!password){
        return res.status(401).json({message:"all fields are required"})
    }
    const isavailable = await user.findOne({email})
    if(isavailable){
       return res.status(404).json({message:"email already taken"})
    }
    const hashpassword = await bcrypt.hash(password,10)
    const user1 = await user.create({
        username,
        email,
        password:hashpassword
        
    })
    if(user1){
       return  res.status(201).json({_id:user1.id,email:user1.email})
    }else{
          res.status(400).json({message:"user not valid"})
    }
         res.status(200).json({message:"registration finished"})
    } catch (error) {
        console.log("registration error",error)
    }
}



export const login = async(req , res)=>{
  console.log("login reached")
 try {
    
   const{email,password}=req.body

   if(!email||!password){
     return res.status(400).json({message:"enter all fields"})
   }
 const user2 = await user.findOne({email})

 if(user2&& await bcrypt.compare(password,user2.password)){
    
    const accesstk = jwt.sign({
        user:{
            email:user2.email,
            username:user2.username,
            id:user2.id,
            role: user2.role
        }
    },process.env.ACCESS_TOKEN,{expiresIn:"1hr"})
    return  res.status(200).json({accesstk})
 }else{
    res.status(404).json({message:"not valid"})
 }
 } catch (error) {
    console.log("login failed")
 }
}


export const current = async(req , res)=>{
    console.log("current controller")
    try {
        res.status(200).json(req.user)
        
    } catch (error) {
         console.log("current failed")
    }
}