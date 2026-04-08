const express = require('express')
const { addStudent, getStudents, updateFeeStatus } = require('../data/students')

const router = express.Router()

router.get('/', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase()
  const all = getStudents()

  if (!q) {
    return res.json(all)
  }

  const filtered = all.filter((student) => {
    const searchable = [student.name, student.grade, student.section, student.guardian]
      .join(' ')
      .toLowerCase()

    return searchable.includes(q)
  })

  return res.json(filtered)
})

router.post('/', (req, res) => {
  const { name, grade, section, guardian } = req.body

  if (!name || !grade || !section || !guardian) {
    return res.status(400).json({
      error: 'name, grade, section, and guardian are required',
    })
  }

  const student = addStudent({ name, grade, section, guardian })
  return res.status(201).json(student)
})

router.patch('/:id/fee-status', (req, res) => {
  const id = Number(req.params.id)
  const { feeStatus } = req.body

  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'invalid student id' })
  }

  if (!['Paid', 'Due'].includes(feeStatus)) {
    return res.status(400).json({ error: "feeStatus must be 'Paid' or 'Due'" })
  }

  const updated = updateFeeStatus(id, feeStatus)
  if (!updated) {
    return res.status(404).json({ error: 'student not found' })
  }

  return res.json(updated)
})

module.exports = router
