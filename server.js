const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// 🔗 Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/myapp")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// 📦 Import User model
const User = require("./models/User");

// 📝 Register Route
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.send("User Registered Successfully 🎉");
  } catch (err) {
    res.status(500).send("Error registering user");
  }
});

// 🔐 Login Route
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.send("Login Successful ✅");
  } else {
    res.status(401).send("Invalid Credentials ❌");
  }
}); 

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
