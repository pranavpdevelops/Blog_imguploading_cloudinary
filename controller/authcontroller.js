import user from "../models/authmodel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


// ================= REGISTER =================

export const register = async (req, res) => {

    console.log("register controller")

    try {

        const {
            username,
            email,
            password
        } = req.body

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "all fields are required"
            })
        }

        const isavailable = await user.findOne({ email })

        if (isavailable) {
            return res.status(409).json({
                message: "email already taken"
            })
        }

        const hashpassword =
            await bcrypt.hash(password, 10)

        const user1 = await user.create({
            username,
            email,
            password: hashpassword,

            // Normal users are created by default
            role: "user"
        })

        return res.status(201).json({
            message: "registration finished",
            _id: user1.id,
            email: user1.email,
            role: user1.role
        })

    } catch (error) {

        console.log(
            "registration error",
            error
        )

        return res.status(500).json({
            message: "Registration failed"
        })
    }
}


// ================= LOGIN =================

export const login = async (req, res) => {

    console.log("login reached")

    try {

        const {
            email,
            password
        } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "enter all fields"
            })
        }

        const user2 =
            await user.findOne({ email })

        if (
            user2 &&
            await bcrypt.compare(
                password,
                user2.password
            )
        ) {

            const accesstk = jwt.sign(

                {
                    user: {
                        email: user2.email,
                        username: user2.username,
                        id: user2.id,
                        role: user2.role
                    }
                },

                process.env.ACCESS_TOKEN,

                {
                    expiresIn: "1hr"
                }
            )

            console.log(accesstk)

            return res.status(200).json({

                message: "Login successful",

                accesstk,

                // Send user information to frontend
                user: {
                    id: user2.id,
                    username: user2.username,
                    email: user2.email,
                    role: user2.role
                }
            })
        }

        return res.status(401).json({
            message: "Invalid email or password"
        })

    } catch (error) {

        console.log(
            "login failed",
            error
        )

        return res.status(500).json({
            message: "Login failed"
        })
    }
}


// ================= CURRENT USER =================

export const current = async (req, res) => {

    console.log("current controller")

    try {

        return res.status(200).json({
            user: req.user
        })

    } catch (error) {

        console.log(
            "current failed",
            error
        )

        return res.status(500).json({
            message: "Unable to get current user"
        })
    }
}