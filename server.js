require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const jobRoutes = require("./routes/jobs");

const app = express();

app.use(express.json());

app.use("/api/jobs", jobRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB Connected")).catch(err => console.log(err));

app.listen(process.env.PORT, () => {
    console.log("Server running on port 5000");
});