const express = require("express");

const router = express.Router();

const User =
require("../models/User");

// REGISTER
router.post("/register", async (req, res) => {

  try {

    const user =
    new User(req.body);

    await user.save();

    res.status(201).json(user);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {

  try {

    const { email, password } =
    req.body;

    const user =
    await User.findOne({
      email,
      password
    });

    if (user) {

      res.json({
        success: true,
        message: "Login Successful"
      });

    } else {

      res.json({
        success: false,
        message: "Invalid Credentials"
      });
    }

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;