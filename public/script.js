

const params =
    new URLSearchParams(
        window.location.search
    )

const editId =
    params.get("edit")

console.log("edit id", editId)

const registerForm =
    document.getElementById("registerForm")

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async (e) => {

            e.preventDefault()

            const username =
                document
                    .getElementById("username")
                    .value
                    .trim()

            const email =
                document
                    .getElementById("email")
                    .value
                    .trim()

            const password =
                document
                    .getElementById("password")
                    .value

            try {

                const response =
                    await fetch(
                        "/api/user/register",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                username,
                                email,
                                password
                            })
                        }
                    )

                const data =
                    await response.json()

                if (!response.ok) {

                    alert(data.message)

                    return
                }

                alert(
                    "Register successful"
                )

                window.location.href =
                    "/login.html"

            } catch (error) {

                console.log(error)
            }
        }
    )
}

const loginForm =
    document.getElementById("loginform")

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async (e) => {

            e.preventDefault()

            const email =
                document
                    .getElementById("email")
                    .value
                    .trim()

            const password =
                document
                    .getElementById("password")
                    .value

            try {

                const response =
                    await fetch(
                        "/api/user/login",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                email,
                                password
                            })
                        }
                    )

                const data =
                    await response.json()

                if (!response.ok) {

                    alert(data.message)

                    return
                }
                localStorage.setItem(
                    "token",
                    data.accesstk
                )

                localStorage.setItem(
                    "user",
                    JSON.stringify(
                        data.user
                    )
                )


                alert(
                    "Login successful"
                )

                window.location.href =
                    "/blog.html"

            } catch (error) {

                console.log(error)
            }
        }
    )
}

const form =
    document.getElementById("blogform")

if (form) {

    form.addEventListener(
        "submit",
        async (e) => {

            e.preventDefault()


            const token =
                localStorage.getItem(
                    "token"
                )


            if (!token) {

                window.location.href =
                    "/login.html"

                return
            }


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim()


            const description =
                document
                    .getElementById(
                        "description"
                    )
                    .value
                    .trim()


            const images =
                document
                    .getElementById(
                        "images"
                    )
                    .files


            if (!name || !description) {

                alert(
                    "All fields are required"
                )

                return
            }


            const formdata =
                new FormData()


            formdata.append(
                "name",
                name
            )


            formdata.append(
                "description",
                description
            )


            for (
                const image of images
            ) {

                formdata.append(
                    "image",
                    image
                )
            }


            try {

                let response

                if (editId) {

                    response =
                        await fetch(
                            `/api/create/blog/${editId}`,
                            {
                                method: "PUT",

                                headers: {
                                    Authorization:
                                        `Bearer ${token}`
                                },

                                body: formdata
                            }
                        )

                }

                else {

                    response =
                        await fetch(
                            "/api/create/blog",
                            {
                                method: "POST",

                                headers: {
                                    Authorization:
                                        `Bearer ${token}`
                                },

                                body: formdata
                            }
                        )
                }


                const data =
                    await response.json()


                console.log(
                    "Blog response:",
                    data
                )

                if (
                    response.status === 401
                ) {

                    localStorage.removeItem(
                        "token"
                    )

                    localStorage.removeItem(
                        "user"
                    )

                    window.location.href =
                        "/login.html"

                    return
                }
                if (

                    response.status === 403
                ) {

                    alert(
                        data.message
                    )

                    return
                }

                if (!response.ok) {

                    alert(
                        data.message
                    )

                    return
                }

                if (editId) {

                    alert(
                        "Blog updated successfully"
                    )

                } else {

                    alert(
                        "Blog created successfully"
                    )
                }


                window.location.href =
                    "/blog.html"


            } catch (error) {

                console.log(
                    "Blog error:",
                    error
                )
            }
        }
    )
}


async function loadEditBlog() {

    if (!editId) {

        return
    }


    try {

        const response =await fetch("/api/create/blogs")


        const blogs =await response.json()


        if (!response.ok) {

            alert(
                blogs.message
            )

            return
        }


        const selectedBlog =
            blogs.find(
                blog =>
                    blog._id === editId
            )


        if (!selectedBlog) {

            alert(
                "Blog not found"
            )

            return
        }

        document.getElementById(
            "name"
        ).value =
            selectedBlog.name


        document.getElementById(
            "description"
        ).value =
            selectedBlog.description

        const formTitle =
            document.getElementById(
                "formTitle"
            )

        if (formTitle) {

            formTitle.textContent =
                "Edit Blog"
        }

        const submitBtn =
            document.getElementById(
                "submitBtn"
            )

        if (submitBtn) {

            submitBtn.textContent =
                "Update Blog"
        }


    } catch (error) {

        console.log(
            "Load edit blog error:",
            error
        )
    }
}

async function checkAdmin() {

    const token =
        localStorage.getItem(
            "token"
        )


    if (!token) {

        window.location.href =
            "/login.html"

        return
    }


    try {

        const response =
            await fetch(
                "/api/user/current",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            )


        const data =
            await response.json()


        if (!response.ok) {

            localStorage.removeItem(
                "token"
            )

            localStorage.removeItem(
                "user"
            )

            window.location.href =
                "/login.html"

            return
        }


        localStorage.setItem(
            "user",
            JSON.stringify(
                data.user || data
            )
        )

    } catch (error) {

        console.log(error)
    }
}

async function getBlogs() {

    const blogsContainer =
        document.getElementById(
            "blogs"
        )

    if (!blogsContainer) {

        return
    }

    const token =
        localStorage.getItem(
            "token"
        )


    const currentUser =
        JSON.parse(
            localStorage.getItem(
                "user"
            )
        )

    if (!token || !currentUser) {

        window.location.href =
            "/login.html"

        return
    }
    try {

        const response =
            await fetch(
                "/api/create/blogs",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            )

        const data =
            await response.json()

        if (
            response.status === 401
        ) {

            localStorage.removeItem(
                "token"
            )

            localStorage.removeItem(
                "user"
            )

            window.location.href =
                "/login.html"

            return
        }

        if (!response.ok) {

            blogsContainer.innerHTML = `
                <p>
                    ${data.message}
                </p>
            `

            return
        }


        blogsContainer.innerHTML = ""


        data.forEach(blog => {

            const blogDiv =
                document.createElement(
                    "div"
                )

            const blogUserId =
                blog.user_id?._id ||
                blog.user_id


            const isOwner =
                String(blogUserId) ===
                String(currentUser.id)

            const canEdit =
                currentUser.role ===
                "admin" ||
                isOwner

            blogDiv.innerHTML = `

                <h2>
                    ${blog.name}
                </h2>

                <p>
                    ${blog.description}
                </p>

                <div>

                    ${
                        blog.image
                            .map(image => `
                                <img
                                    src="${image}"
                                    width="200"
                                    alt="${blog.name}"
                                >
                            `)
                            .join("")
                    }

                </div>

                <hr>
            `


            blogsContainer.appendChild(
                blogDiv
            )

            if (canEdit) {


          const actions = document.createElement("div")
          actions.className = "blog-actions"

          const editButton = document.createElement("button")
          editButton.textContent = "Edit"
          editButton.className = "edit-btn"

          editButton.addEventListener("click", () => {
           window.location.href =
        `/createblog.html?edit=${blog._id}`
})


const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.className = "delete-btn";

deleteButton.addEventListener("click", () => {
    deleteBlog(blog._id);
});


actions.appendChild(editButton);
actions.appendChild(deleteButton);

blogDiv.appendChild(actions)
            }
             

             

        })

    } catch (error) {

        console.log(
            "Get blogs error:",
            error
        )
    }
}

async function deleteBlog(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this blog?"
        )


    if (!confirmDelete) {

        return
    }


    const token =
        localStorage.getItem(
            "token"
        )


    try {

        const response =
            await fetch(
                `/api/create/blog/${id}`,
                {
                    method: "DELETE",

                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            )


        const data =
            await response.json()

        if (
            response.status === 401
        ) {

            localStorage.removeItem(
                "token"
            )

            localStorage.removeItem(
                "user"
            )

            window.location.href =
                "/login.html"

            return
        }

        if (
            response.status === 403
        ) {

            alert(
                data.message
            )

            return
        }

        if (!response.ok) {

            alert(
                data.message
            )

            return
        }


        alert(
            "Blog deleted successfully"
        )


        getBlogs()


    } catch (error) {

        console.log(
            "Delete error:",
            error
        )
    }
}

if (
    window.location.pathname ===
    "/blog.html"
) {

    getBlogs()
}


if (
    window.location.pathname ===
    "/createblog.html"
) {

    loadEditBlog()
}

if (
    window.location.pathname ===
    "/index.html"
) {

    checkAdmin()
}