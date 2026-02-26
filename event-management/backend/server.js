const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const eventRoutes = require("./routes/eventRoutes");

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type",
  })
);

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/eventdb")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/events", eventRoutes);

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));