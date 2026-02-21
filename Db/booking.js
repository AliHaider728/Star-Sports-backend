const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    city: String,
    date: String,
    day: String,
    accName: String,
    seatNumber: String,
    countryCode: String,
    sportName: String,
    price: Number,
    paymentMethod: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
