const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const providerRoutes = require("./routes/providerRoutes");
const userRoutes = require("./routes/userRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// DATABASE CONNECTION
mongoose.connect(
  "mongodb://127.0.0.1:27017/smartserve"
)

.then(() => {
  console.log("MongoDB Connected");
})

.catch((err) => {
  console.log(err);
});

// ROUTES
app.use("/api/providers", providerRoutes);
app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);

// SERVER
app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});