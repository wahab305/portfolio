import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import contactRoutes from './routes/contact.js'
import dataRoutes from './routes/data.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8000

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/data', dataRoutes)

// Test route
app.get('/', (req, res) => res.send('Server is running!'))

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
