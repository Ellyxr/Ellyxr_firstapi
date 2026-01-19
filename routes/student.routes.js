const express = require("express");
const router = express.Router();

const {
    getStudents,
    getSingleStudent,
    addStudent,
    editStudent,
    editStudentStatus,
    removeStudent,
} = require("../controllers/student.controller");

router.get("/", getStudents);
router.get("/:id",getSingleStudent);
router.post("/",addStudent);
router.put("/:id",editStudent);
router.patch("/:id/status",editStudentStatus);
router.delete("/:id",removeStudent);

module.exports = router;