const express = require("express");
const { deleteStudentProfile } = require("../controller/deleteStudentController");
const { protectStudent } = require("../middleware/authMiddleware");

const router = express.Router();

router.delete("/students/delete/:rollNumber", protectStudent, deleteStudentProfile);

module.exports = router;
