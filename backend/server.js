require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const Transaction = require("./models/Transaction");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Middleware
app.use(cors());
app.use(express.json());
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => console.log(err));

const tollRate = {
  Car: 50,
  Truck: 100,
  Bus: 80,
  Motorcycle: 20,
};

app.post("/entry", async (req, res) => {
  try {
    const { vehicleNumber, vehicleType, driverName } = await req.body;
    const tollFee = tollRate[vehicleType] || 0;
    const transaction = new Transaction({
      ticketId: Date.now().toString(),
      vehicleNumber,
      vehicleType,
      driverName,
      tollFee,
    });
    await transaction.save();
    res.json({ message: "Entry recorded", ticketId: transaction.ticketId });
  } catch (error) {
    res.status(500).json({ message: "Error recording entry", error });
  }
});

app.put("/exit/:ticketId", async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndUpdate(
      { ticketId: req.params.ticketId.trim() }, // ADD .trim()
      { exitTime: Date.now(), status: "Exited", paymentStatus: "Paid" },
      { new: true },
    );

    if (!transaction) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.status(200).json({ success: true, data: transaction });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/transactions", async (req, res) => {
  const transactions = await Transaction.find();
  res.json({ success: true, data: transactions });
});

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();
    res.status(200).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Create token
    const token = jwt.sign({ id: user._id }, "secretkey123", {
      expiresIn: "1h",
    });

    res
      .status(200)
      .json({ message: "Login successful", token, name: user.name });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
