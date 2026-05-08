const Course = require("../models/Course");

// get all courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ message: "Error fetching courses" });
  }
};

// add new course (admin only)
const addCourse = async (req, res) => {
  const { title, description, price, duration } = req.body;

  try {
    const newCourse = new Course({
      title: title,
      description: description,
      price: price,
      duration: duration
    });

    await newCourse.save();
    res.status(201).json({ message: "Course added successfully", course: newCourse });
  } catch (err) {
    console.log("Error adding course:", err);
    res.status(500).json({ message: "Error adding course" });
  }
};

// update course
const updateCourse = async (req, res) => {
  const courseId = req.params.id;
  const { title, description, price, duration } = req.body;

  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      { title, description, price, duration },
      { new: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course updated", course: updatedCourse });
  } catch (err) {
    res.status(500).json({ message: "Error updating course" });
  }
};

// delete course
const deleteCourse = async (req, res) => {
  const courseId = req.params.id;

  try {
    const deleted = await Course.findByIdAndDelete(courseId);

    if (!deleted) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting course" });
  }
};

module.exports = { getAllCourses, addCourse, updateCourse, deleteCourse };
