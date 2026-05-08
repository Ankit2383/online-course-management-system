const express = require("express");
const router = express.Router();
const { enrollCourse, getMyEnrollments } = require("../controllers/enrollController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/enroll", verifyToken, enrollCourse);
router.get("/my-courses", verifyToken, getMyEnrollments);

module.exports = router;
