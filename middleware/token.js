import jwt from "jsonwebtoken"


export const validatetoken=async(req,res,next)=>{

try {
    
    const authheader = req.headers.Authorization||req.headers.authorization
    let token;
    if(authheader&&authheader.startsWith("Bearer")){
        token=authheader.split(" ")[1]
        jwt.verify(token,process.env.ACCESS_TOKEN,(err,decoded)=>{
            if(err){
                res.status(400).json({message:"token not created"})
            }
            req.user=decoded.user
            next()
        })
    }
} catch (error) {
      console.log("token creation failed")
}
}