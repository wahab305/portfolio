import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
const router = express.Router()

const users = []

router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password)
    return res.status(400).json({ error: 'All fields are required' })

  const existing = users.find(u => u.email === email)
  if (existing)
    return res.status(400).json({ error: 'User already exists' })

  const hashed = await bcrypt.hash(password, 10)
  const user = { id: users.length + 1, name, email, password: hashed }
  users.push(user)

  const token = jwt.sign({ id: user.id, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1d' })
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = users.find(u => u.email === email)
  if (!user)
    return res.status(400).json({ error: 'Invalid credentials' })

  const match = await bcrypt.compare(password, user.password)
  if (!match)
    return res.status(400).json({ error: 'Invalid credentials' })

  const token = jwt.sign({ id: user.id, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1d' })
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } })
})

export default router
