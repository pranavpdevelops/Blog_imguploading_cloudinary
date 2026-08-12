import blog from "../models/blogmodel.js"

export const blogupload = async(req , res)=>{
    console.log("succefully created")
   try {

      const imageUrls = req.files.map((file)=>file.path)

         const blogs = await blog.create({
            name:req.body.name,
             description: req.body.description,
             image: imageUrls   

         })
         res.status(201).json({
        message: "Blog created successfully",
        blog: blogs
      })
   } catch (error) {
      
      console.log(error,"controller issue")

      res.status(500).json({
        message: "Error creating blog",
        error: error.message
      });
   }
       
}