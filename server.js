import express from "express"
import multer from "multer";
import { connectdb } from "./config/db.js";
import router from "./routes/blogroute.js";



const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

await connectdb()



app.use("/api",router)

app.listen(3000, () => {
    console.log(`running on : http://localhost:3000`);
})