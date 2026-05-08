const mongoose = require("mongoose");

// course schema
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  duration: {
    type: String,  // like "4 weeks" or "10 hours"
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);
