const Student = require("../model/studentModel");

const deleteStudentProfile = async (req, res) => {
  try {
    const { rollNumber } = req.params;

    if (!rollNumber) {
      return res.status(400).json({
        success: false,
        message: "rollNumber parameter is required.",
      });
    }

    if (req.student.rollNumber !== rollNumber) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this student profile.",
      });
    }

    const student = await Student.findOne({ rollNumber });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found.",
      });
    }

    await Student.deleteOne({ rollNumber });

    return res.status(200).json({
      success: true,
      message: "Student profile deleted successfully.",
      deletedStudent: {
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
      message: "Failed to delete student profile.",
      error: error.message,
    });
  }
};

module.exports = {
  deleteStudentProfile,
};
