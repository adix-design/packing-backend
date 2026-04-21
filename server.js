const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const itemRoutes = require("./routes/items");
const listRoutes = require("./routes/lists");

const app = express();

app.use(cors());
app.use(express.json());

// CONNECT ROUTES HERE
app.use("/api/items", itemRoutes);
app.use("/api/lists", listRoutes);


// test route
app.get("/", (req, res) => {
  res.send("API running");
});

mongoose.connect("mongodb://127.0.0.1:27017/packingDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));