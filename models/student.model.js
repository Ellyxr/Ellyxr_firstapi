const db = require("../config/db");
const getAllStudents = async() => {
    const [rows] = await db.query("SELECT * from tbl_student");
    return rows;
};

const getStudentID = async(id) => {
    const [rows] = await db.query(
        "SELECT * FROM tbl_student WHERE id = ?",
        [id]
    );
    return rows[0];
};

const createStudent = async(user) => {
    const {firstname, lastname, gender, age, course_id, department_id,  status} = user;
    const [res] = await db.query (
        "INSERT INTO tbl_student (firstname, lastname, gender, age, course_id, department_id, status) VALUES (?,?,?,?,?,?,?)",
        [firstname, lastname, gender, age, course_id, department_id, status]
    );
    return res;
};

const updateStudent = async(id, { firstname, lastname, gender, age, course_id, department_id,  status }) => {
    const [res] = await db.query (
        "UPDATE tbl_student SET firstname =? , lastname =?, gender =?, age =?, course_id =?, department_id =?,  status =? WHERE id = ?",
        [firstname, lastname, gender, age, course_id, department_id,  status, id]
    );
    return res;
};

const updateStudentStatus = async(id, status) => {
    const [res] = await db.query( 
        "UPDATE tbl_student SET status = ? WHERE id = ?",
        [status, id]
    );
    return res;
};

const deleteStudent = async(id) => {
    const [res] = await db.query(
        "DELETE FROM tbl_student WHERE id = ?",
        [id]
    );
    return res;
}

module.exports = {
    getAllStudents,
    getStudentID,
    createStudent,
    updateStudent,
    updateStudentStatus,
    deleteStudent,
};