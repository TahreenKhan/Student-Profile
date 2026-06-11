const express = require("express");
const { registerStudent } = require("../controller/studentController");

const router = express.Router();

router.post("/students/register", registerStudent);

module.exports = router;
