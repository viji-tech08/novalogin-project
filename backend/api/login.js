const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const validEmail = "viji@gmail.com";
const validPassword = "123456";

app.post("/", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  if (
    email.toLowerCase() === validEmail &&
    password === validPassword
  ) {
    return res.status(200).json({
      success: true,
      message: "Login successful!",
      user: {
        name: "Viji",
        email: validEmail,
      },
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid email or password",
  });
});

module.exports = app;