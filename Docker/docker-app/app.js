const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Mongo connection (IMPORTANT: use service name "mongo")
mongoose.connect("mongodb://mongo:27017/test")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get("/hello", (req, res) => {
  res.send("Hello from Docker App 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});