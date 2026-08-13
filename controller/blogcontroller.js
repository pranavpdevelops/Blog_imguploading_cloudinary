import blog from "../models/blogmodel.js"


// ================= CREATE BLOG =================

export const blogupload = async (req, res) => {

    console.log("successfully created")

    try {

        const imageUrls =
            req.files.map(file => file.path)

        const blogs = await blog.create({

            name: req.body.name,

            description:
                req.body.description,

            image: imageUrls,

            user_id: req.user.id
        })

        return res.status(201).json({

            message: "Blog created successfully",

            blog: blogs
        })

    } catch (error) {

        console.log(
            error,
            "controller issue"
        )

        return res.status(500).json({

            message: "Error creating blog"
        })
    }
}


// ================= GET BLOGS =================

export const getBlogs = async (req, res) => {

    try {

        const blogs =
            await blog.find()

        return res.status(200).json(blogs)

    } catch (error) {

        console.log(error)

        return res.status(500).json({

            message: "Failed to get blogs"
        })
    }
}


// ================= UPDATE BLOG =================

export const updateBlog = async (req, res) => {

    try {

        const { id } = req.params

        console.log("EDIT ID:", id)
        console.log("USER:", req.user)
        console.log("BODY:", req.body)

        const blogs = await blog.findById(id)

        console.log("BLOG:", blogs)

        if (!blogs) {
            return res.status(404).json({
                message: "Blog not found"
            })
        }

        if (
            req.user.role !== "admin" &&
            String(blogs.user_id) !== String(req.user.id)
        ) {
            return res.status(403).json({
                message: "You can edit only your own blog"
            })
        }

        blogs.name = req.body.name
        blogs.description = req.body.description

        if (req.files && req.files.length > 0) {
            blogs.image = req.files.map(
                file => file.path
            )
        }

        await blogs.save()

        return res.status(200).json({
            message: "Blog updated successfully",
            blog: blogs
        })

    } catch (error) {

        console.log("UPDATE ERROR:", error)

        return res.status(500).json({
            message: error.message
        })
    }
}

// ================= DELETE BLOG =================

export const deleteBlog = async (req, res) => {

    try {

        const { id } = req.params

        const blogs =
            await blog.findById(id)

        if (!blogs) {

            return res.status(404).json({

                message: "Blog not found"
            })
        }


        // Admin can delete any blog
        // User can delete only own blog

        if (
            req.user.role !== "admin" &&
            blogs.user_id.toString() !== req.user.id
        ) {

            return res.status(403).json({

                message:
                    "You can delete only your own blog"
            })
        }


        await blog.findByIdAndDelete(id)


        return res.status(200).json({

            message:
                "Blog deleted successfully"
        })

    } catch (error) {

        console.log(error)

        return res.status(500).json({

            message: error.message
        })
    }
}