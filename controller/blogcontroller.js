import blog from "../models/blogmodel.js"

export const blogupload = async(req , res)=>{
    console.log("succefully created")
   try {

      const imageUrls = req.files.map((file)=>file.path)

         const blogs = await blog.create({
            name:req.body.name,
             description: req.body.description,
             image: imageUrls ,
             user_id:req.user.id,
               

         })
         res.status(201).json({
        message: "Blog created successfully",
        blog: blogs
      })
   } catch (error) {
      
      console.log(error,"controller issue")

      res.status(500).json({
        message: "Error creating blog",
      
      });
   }
       
}
export const getBlogs = async (req, res) => {

    try {

        const blogs = await blog.find()

        return res.status(200).json(blogs)

    } catch (error) {

        console.log(error)

        return res.status(500).json({
            message: "Failed to get blogs"
        })
    }
}