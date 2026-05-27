const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  customerName: String,
  providerName: String,
  date: String
});

module.exports = mongoose.model("Booking", bookingSchema);