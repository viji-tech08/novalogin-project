
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock credentials
const validEmail = "viji@gmail.com";
const validPassword = "123456";

// Home route
app.get("/", (req, res) => {
  res.send("NovaLogin Backend Server is Running!");
});

// Login API
app.post("/api/login", (req, res) => {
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

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
