const Student = require("../model/studentModel");
const generateToken = require("../utils/generateToken");

const loginStudent = async (req, res) => {
  try {
    const {
      name,
      rollNumber,
      rollNumbr,
      phoneNo,
      class: studentClass,
      teacher,
      department,
    } = req.body;
    const studentRollNumber = rollNumber || rollNumbr;

    if (!name || !studentRollNumber || !phoneNo || !studentClass || !teacher || !department) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
        requiredFields: ["name", "rollNumber", "phoneNo", "class", "teacher", "department"],
      });
    }

    const student = await Student.findOne({
      name,
      rollNumber: studentRollNumber,
      phoneNo,
      class: studentClass,
      teacher,
      department,
    });

    if (!student) {
      return res.status(401).json({
        success: false,
        message: "login error.",
      });
    }

    const token = generateToken(student._id);
    student.token = token;
    await student.save();

    return res.status(200).json({
      success: true,
      message: "logged in Sucessfully.",
      token,
      student: {
        id: student._id,
        name: student.name,
        rollNumber: student.rollNumber,
        phoneNo: student.phoneNo,
        class: student.class,
        teacher: student.teacher,
        department: student.department,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Student login failed.",
      error: error.message,
    });
  }
};

const getStudentProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    student: req.student,
  });
};

const updateStudentProfile = async (req, res) => {
  try {
    const studentRollNumber = req.params.rollNumber || req.body.rollNumber;

    if (!studentRollNumber) {
      return res.status(400).json({
        success: false,
        message: "rollNumber is required.",
      });
    }

    if (req.body.rollNumber !== undefined) {
      return res.status(400).json({
        success: false,
        message: "roll number can't be updated.",
      });
    }

    const allowedFields = [
      "name",
      "class",
      "department",
      "teacher",
      "phoneNo",
      "PhoneNumber",
    ];
    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (updateData.PhoneNumber !== undefined) {
      updateData.phoneNo = updateData.PhoneNumber;
      delete updateData.PhoneNumber;
    }

    const updatedProfile = await Student.findOneAndUpdate(
      { rollNumber: studentRollNumber },
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select("-token");

    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      student: updatedProfile,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Roll number already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Profile update failed.",
      error: error.message,
    });
  }
};

module.exports = {
  loginStudent,
  getStudentProfile,
  updateStudentProfile,
};
