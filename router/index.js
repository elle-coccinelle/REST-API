const express = require("express");
const User = require("../models/User");
const router = express.Router();

router.post("/create-user", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const newUser = await User.create({
      name,
      email,
      phone,
    });
    res.json({
      status: 201,
      message: "User Created Succesfully",
      data: newUser,
    });
  } catch (error) {
    res.json({
      status: 500,
      message: `there is an error server ${error}`,
    });
  }
});

router.put("/edit-user/:id", async (req, res) => {
  try {
    const findUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
      },
      { new: true }
    );
    res.json({
      status: 200,
      message: "User updated Succesfully",
      data: findUser,
    });
  } catch (error) {
    res.json({
      status: 500,
      message: `there is an error server ${error}`,
    });
  }
});
router.patch("/edit-user/:id", async (req, res) => {
  try {
    const findUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
      },
      { new: true }
    );
    res.json({
      status: 200,
      message: "User updated Succesfully",
      data: findUser,
    });
  } catch (error) {
    res.json({
      status: 500,
      message: `there is an error server ${error}`,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await User.find({});
    res.json({ status: 200, message: "Users list", data: users });
  } catch (error) {
    res.json({
      status: 500,
      message: `there is an error server ${error}`,
    });
  }
});

router.delete("/delete-user/:id", async (req, res) => {
  try {
    const findUser = await User.findByIdAndDelete(
      req.params.id,

      { new: true }
    );
    res.json({
      status: 200,
      message: "User deleted Succesfully",
      data: findUser,
    });
  } catch (error) {
    res.json({
      status: 500,
      message: `there is an error server ${error}`,
    });
  }
});
module.exports = router;
