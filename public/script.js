

const registerForm = document.getElementById("registerForm")

if (registerForm) {

    registerForm.addEventListener("submit", async (e) => {

        e.preventDefault()

        const username =
            document.getElementById("username").value.trim()

        const email =
            document.getElementById("email").value.trim()

        const password =
            document.getElementById("password").value

        try {

            const response = await fetch("/api/user/register", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    username,
                    email,
                    password
                })
            })

            const data = await response.json()

            if (!response.ok) {
                alert(data.message)
                return
            }
            alert("Register successful")
            window.location.href = "/login.html"

        } catch (error) {

            console.log(error)

        }
    })
}



const loginForm = document.getElementById("loginform")
if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault()

        const email =
            document.getElementById("email").value.trim()

        const password =
            document.getElementById("password").value

        try {

            const response = await fetch("/api/user/login", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            })

            const data = await response.json()

            if (!response.ok) {
                alert(data.message)
                return
            }

            localStorage.setItem(
                "token",
                data.accesstk
            )

            alert("Login successful")

            window.location.href = "blog.html"

        } catch (error) {

            console.log(error)

        }
    })
}



const form = document.getElementById("blogform")

if (form) {

    form.addEventListener("submit", async (e) => {

        e.preventDefault()

        const name =
            document.getElementById("name").value.trim()

        const description =
            document.getElementById("description").value.trim()

        const images =
            document.getElementById("images").files


        const token =
            localStorage.getItem("token")
        
        if (!token) {
            window.location.href = "/login.html"
            return
        }

        const formdata = new FormData()

        formdata.append("name", name)

        formdata.append(
            "description",
            description
        )

        for (const image of images) {

            formdata.append(
                "image",
                image
            )

        }

        try {

            const response = await fetch(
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


            const data =
                await response.json()

            if (response.status === 401) {

                localStorage.removeItem("token")

                window.location.href =
                    "/login.html"

                return
            }
  
            if (response.status === 403) {

                alert(
                    "Only admin can create blogs"
                )
                return
            }

            if (!response.ok) {
                alert(data.message)
               return
            }

            alert(
                "Blog created successfully"
            )
            window.location.href = "/blog.html"

            form.reset()


        } catch (error) {

            console.log(
                error,
                "something wrong"
            )

        }
    })
}

async function checkAdmin() {
    const token =
        localStorage.getItem("token")

    if (!token) {
        window.location.href = "/login.html"
        return
    }

    const response = await fetch(
        "/api/user/current",
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    )

    const data = await response.json()

    if (!response.ok) {

        localStorage.removeItem("token")
        window.location.href =
            "/login.html"

        return
    }
}


async function getBlogs() {
    const blogsContainer = document.getElementById("blogs")
    if (!blogsContainer) {
        return
    }
    try {

        const response = await fetch("/api/create/blogs")
        const data = await response.json()

        if (!response.ok) {
            blogsContainer.innerHTML = `
                <p>${data.message}</p>
            `
            return
        }

        blogsContainer.innerHTML = ""

        data.forEach(blog => {

            const blogDiv = document.createElement("div")

            blogDiv.innerHTML = `
                <h2>${blog.name}</h2>

                <p>${blog.description}</p>

                <div>
                    ${blog.image.map(image => `
                        <img 
                            src="${image}" 
                            width="200"
                            alt="${blog.name}"
                        >
                    `).join("")}
                </div>

                <hr>
            `

            blogsContainer.appendChild(blogDiv)
        })

    } catch (error) {

        console.log("Get blogs error:", error)

    }
}
if (window.location.pathname === "/blog.html") {
    getBlogs()
}

if (window.location.pathname === "/index.html") {
    checkAdmin()

}
