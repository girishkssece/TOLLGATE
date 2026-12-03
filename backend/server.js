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
  const transaction = await Transaction.findOneAndUpdate(
    { ticketId: req.params.ticketId },
    { exitTime: Date.now(), status: "Exited", paymentStatus: "Paid" },
    { new: true }, // returns updated document
  );
  res.json({ success: true, data: transaction });
});

app.get("/transactions", async (req, res) => {
  const transactions = await Transaction.find();
  res.json({ success: true, data: transactions });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
