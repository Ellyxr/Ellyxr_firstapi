const student = require("../models/student.model");

const getStudents = async (req, res) => {
  try {
    const students = await student.getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSingleStudent = async (req,res) => {
    try{
       const students =await student.getStudentID(req.params.id);

       if (!students) {
        return res.status(404).json({ message: 'Student not found'});
       }

       res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message});
    };
};

const addStudent = async(req,res) => {
    try {
        const result = await student.createStudent(req.body);
        res.status(201).json({
            id: result.insertId,
            ...req.body,
        });
    } catch (error) {
        res.status(500).json({ message: error.message});
    }
}

const editStudent = async(req,res) => {
    try {
        await student.updateStudent(req.params.id, req.body);
        res.json({message: "Student updated successfully"});
    } catch (error) {
        res.status(500).json({message: error.mesasge})
    };
};

const editStudentStatus = async (req,res) => {
    try {
        const {status} = req.body;
        await student.updateStudentStatus(req.params.id, status);
        res.json({message: "Student status updated successfully"});
    } catch (error){
        res.status(500).json({message: error.message});
    };
};

const removeStudent = async(req,res) => {
    try {
        const students = await student.deleteStudent(req.params.id);

        if (students === 0) {
            return res.status(404).json({message: "Student does not exist"})
        }

        res.json({message: "Student deleted successfully"});
    } catch (error) {
        res.status(500).json({message: error.message});
    };
};

module.exports = {
  getStudents,
  getSingleStudent,
  addStudent,
  editStudent,
  editStudentStatus,
  removeStudent,
};
