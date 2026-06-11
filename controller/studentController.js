const Student = require("../model/studentModel");
const generateToken = require("../utils/generateToken");

const registerStudent = async (req, res) => {
  try {
    const { name, rollNumber, phoneNo, class: studentClass, teacher, department } = req.body;

    if (!name || !rollNumber || !phoneNo || !studentClass || !teacher || !department) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
        requiredFields: ["name", "rollNumber", "phoneNo", "class", "teacher", "department"],
      });
    }

    const existingStudent = await Student.findOne({ rollNumber });

    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "This Student is already registered.",
      });
    }

    const student = await Student.create({
      name,
      rollNumber,
      phoneNo,
      class: studentClass,
      teacher,
      department,
      token: "pending",
    });
    const token = generateToken(student._id);
    student.token = token;
    await student.save();

    return res.status(201).json({
      success: true,
      message: "Student registered successfully.",
      token,
      student: {
        id: student._id,
        name: student.name,
        rollNumber: student.rollNumber,
        phoneNo: student.phoneNo,
        class: student.class,
        teacher: student.teacher,
        department: student.department,
        token: student.token,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This Student is already registered.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Student registration failed.",
      error: error.message,
    });
  }
};

module.exports = {
  registerStudent,
};
