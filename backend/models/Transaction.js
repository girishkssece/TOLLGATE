const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true },
  vehicleNumber: { type: String, required: true },
  vehicleType: { type: String, required: true },
  driverName: { type: String },
  entryTime: { type: Date, default: Date.now },
  exitTime: { type: Date },
  tollFee: { type: Number, required: true },
  status: { type: String, enum: ["Inside", "Exited"], default: "Inside" },
  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid"],
    default: "Pending",
  },
});
module.exports = mongoose.model("Transactions", transactionSchema);
