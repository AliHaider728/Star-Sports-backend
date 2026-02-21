const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/stadium')
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ DB connection error:", err));

module.exports = mongoose;
