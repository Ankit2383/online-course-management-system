const express = require("express");
const router = express.Router();
const { getAllCourses, addCourse, updateCourse, deleteCourse } = require("../controllers/courseController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// anyone logged in can view courses
router.get("/courses", getAllCourses);

// admin only routes
router.post("/courses", verifyToken, isAdmin, addCourse);
router.put("/courses/:id", verifyToken, isAdmin, updateCourse);
router.delete("/courses/:id", verifyToken, isAdmin, deleteCourse);

module.exports = router;
