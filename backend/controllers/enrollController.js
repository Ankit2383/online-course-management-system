const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// enroll in a course
const enrollCourse = async (req, res) => {
  const { courseId } = req.body;
  const userId = req.user.id;

  try {
    // check if already enrolled
    const alreadyEnrolled = await Enrollment.findOne({
      userId: userId,
      courseId: courseId
    });

    if (alreadyEnrolled) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    const enrollment = new Enrollment({
      userId: userId,
      courseId: courseId
    });

    await enrollment.save();
    res.status(201).json({ message: "Enrolled successfully!" });

  } catch (err) {
    console.log("Enrollment error:", err);
    res.status(500).json({ message: "Error enrolling in course" });
  }
};

// get enrolled courses for current user
const getMyEnrollments = async (req, res) => {
  const userId = req.user.id;

  try {
    // get all enrollments and populate course details
    const enrollments = await Enrollment.find({ userId: userId }).populate("courseId");
    res.status(200).json(enrollments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching enrollments" });
  }
};

module.exports = { enrollCourse, getMyEnrollments };
