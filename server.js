const express = require("express");
const { connectDb } = require("./config/connectDb");
const User = require("./models/User");

const app = express();
app.use(express.json());

const PORT = 3001;

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server running on Port ${PORT}`);
});

connectDb();

const router = express.Router();

app.use("/api", require("./router"));
