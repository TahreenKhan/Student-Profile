const express = require("express");
const {
  loginStudent,
  getStudentProfile,
  updateStudentProfile,
} = require("../controller/studentLoginController");
const { protectStudent } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/students/login", protectStudent, loginStudent);

router.use(protectStudent);
router.get("/students/profile", getStudentProfile);
router.put("/students/profile", updateStudentProfile);
router.put("/students/profile/:rollNumber", updateStudentProfile);

module.exports = router;
