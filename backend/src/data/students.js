const students = [
  {
    id: 1,
    name: 'Aarav Patel',
    grade: 'Grade 10',
    section: 'A',
    guardian: 'Meera Patel',
    attendanceRate: 94,
    feeStatus: 'Paid',
  },
  {
    id: 2,
    name: 'Diya Sharma',
    grade: 'Grade 9',
    section: 'B',
    guardian: 'Rohit Sharma',
    attendanceRate: 88,
    feeStatus: 'Due',
  },
]

let nextId = students.length + 1

function getStudents() {
  return students
}

function addStudent(payload) {
  const student = {
    id: nextId++,
    name: payload.name,
    grade: payload.grade,
    section: payload.section,
    guardian: payload.guardian,
    attendanceRate: payload.attendanceRate ?? 100,
    feeStatus: payload.feeStatus ?? 'Due',
  }

  students.unshift(student)
  return student
}

function updateFeeStatus(id, feeStatus) {
  const student = students.find((entry) => entry.id === id)
  if (!student) return null

  student.feeStatus = feeStatus
  return student
}

module.exports = {
  getStudents,
  addStudent,
  updateFeeStatus,
}
