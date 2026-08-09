const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    console.log("Login:", username);

    console.log("password:", password);
 
    const user = await User.findOne({
  username: username,
  password: password
});

console.log("User found:", user);

    if (!user) {
      return res.status(401).json({
        message: "Username and password is incorrect"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        flag: user.flag
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token: token,
      user: {
        username: user.username,
        flag: user.flag
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;