const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Root test route */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* 🔥 SIGNUP ROUTE */
app.post("/signup", (req, res) => {
  console.log("Request Body:", req.body); // DEBUG LINE

  const { name, email, password } = req.body;

  // Validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  // SQL query
  const sql =
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.log("❌ Insert Error:", err);
      return res.status(500).json({ message: "Signup failed" });
    }

    console.log("User inserted with ID:", result.insertId);
    return res.status(200).json({ message: "Signup success" });
  });
});

/* Server start */
app.listen(5000, () => {
  console.log("🚀 Backend running on port 5000");
});
