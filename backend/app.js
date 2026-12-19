import express from "express"
import cookie from "cookie-parser"
import cookieParser from "cookie-parser";
import cors from "cors"
import dotenv from "dotenv"

import connectDB from "./utils/db.js" ;
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.routes.js";
import jobRoute from "./routes/jobs.routes.js";
import applicationRoute from "./routes/application.route.js";

dotenv.config({})

const app = express()
const PORT = process.env.PORT ||3000 ;
connectDB(); 

//MIDDLE WARE

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser());

const frontendOrigins = (process.env.FRONTEND_URL || "")
    .split(",")
    .map(origin => origin.trim())
    .filter(Boolean);

const corsOptions = {
    origin: (origin, callback) => callback(
        null,
        !origin || ["http://localhost:5173", "http://localhost:5174", ...frontendOrigins].includes(origin)
    ),
    credentials: true
}

app.use(cors(corsOptions));

// API's 

app.use("/api/v1/user" ,userRoute);
app.use("/api/v1/company" ,companyRoute);
app.use("/api/v1/job" ,jobRoute);
app.use("/api/v1/application" ,applicationRoute);






app.listen(PORT ,()=>{
    console.log(`server running at port ${PORT}`);
});