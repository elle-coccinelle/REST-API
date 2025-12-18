const mongoose = require("mongoose");
require("dotenv").config();
const connectDb = () => {
  mongoose
    .connect(process.env.MONGO_DB_URI)
    .then(() => console.log("database connected successfully"))
    .catch((err) => console.log(err));
};
module.exports = { connectDb };
