import express from "express"
import multer from "multer";
import { connectdb } from "./config/db.js"
import route from "./routes/serverroute.js";



const app = express();

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get("/", (req, res) => {
    res.sendFile(process.cwd() + "/public/indexUser.html")
})

app.use(express.static("public"))

await connectdb()



app.use("/api",route)



app.listen(3000, () => {
    console.log(`running on : http://localhost:3000`);
})