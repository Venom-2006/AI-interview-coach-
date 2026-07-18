const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();
const app = express();
const userRoutes = require("./routes/userRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
connectDB();

const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
// define routes
app.use("/api/users",userRoutes);
app.use("/api/interviews",interviewRoutes);
app.get("/",(req,res)=>{
    res.send("API is running");
})
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})


