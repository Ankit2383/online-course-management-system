const mongoose = require("mongoose");

// enrollment - links user with a course
const enrollmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Enrollment", enrollmentSchema);
