const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

const studentRoutes = require('./routes/students')
const authRoutes = require('./routes/auth')
const mongoose = require('mongoose')


dotenv.config()

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err))

const app = express()
const port = Number(process.env.PORT) || 5000

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'school-backend' })
})

app.use('/api/students', studentRoutes)
app.use('/api/auth', authRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'route not found' })
})

app.listen(port, () => {
  console.log(`School backend running on http://localhost:${port}`)
})
