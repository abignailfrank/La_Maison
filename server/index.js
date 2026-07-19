const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const app = express()
const PORT = process.env.PORT || 5000
const JWT_SECRET = process.env.JWT_SECRET || 'lamaison_super_secret_key_2024'

// ─── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000', credentials: true }))
app.use(express.json())

// ─── In-memory "database" (replace with MongoDB/PostgreSQL in production) ─────
const users = []
const reservations = []

// ─── Auth Middleware ───────────────────────────────────────────
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'Unauthorised. Please log in.' })
  try {
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ message: 'Token invalid or expired.' })
  }
}

// ─── Auth Routes ───────────────────────────────────────────────
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password)
    return res.status(400).json({ message: 'All fields are required.' })

  if (password.length < 6)
    return res.status(400).json({ message: 'Password must be at least 6 characters.' })

  if (users.find(u => u.email.toLowerCase() === email.toLowerCase()))
    return res.status(409).json({ message: 'An account with this email already exists.' })

  const hashed = await bcrypt.hash(password, 12)
  const user = { id: Date.now().toString(), name: name.trim(), email: email.toLowerCase(), password: hashed }
  users.push(user)

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
  res.status(201).json({ name: user.name, email: user.email, token })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password)
    return res.status(400).json({ message: 'Email and password are required.' })

  const user = users.find(u => u.email === email.toLowerCase())
  if (!user) return res.status(401).json({ message: 'Invalid email or password.' })

  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(401).json({ message: 'Invalid email or password.' })

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
  res.json({ name: user.name, email: user.email, token })
})

// ─── Menu Route ────────────────────────────────────────────────
app.get('/api/menu', (req, res) => {
  const menu = [
    { id: 1, category: 'Starters', name: 'Heirloom Tomato Salad', desc: 'Heirloom tomatoes, burrata, basil oil, aged balsamic.', price: 22 },
    { id: 2, category: 'Starters', name: 'Pan-Seared Scallops', desc: 'Hokkaido scallops, cauliflower purée, crispy capers.', price: 38 },
    { id: 3, category: 'Mains', name: 'Wagyu Beef Tenderloin', desc: 'A5 Wagyu, truffle butter, roasted asparagus.', price: 85 },
    { id: 4, category: 'Mains', name: 'Butter Poached Lobster', desc: 'Maine lobster tail, saffron risotto.', price: 72 },
    { id: 5, category: 'Mains', name: 'Miso-Glazed Sea Bass', desc: 'Chilean sea bass, white miso glaze, bok choy.', price: 56 },
    { id: 6, category: 'Desserts', name: 'Crème Brûlée Royale', desc: 'Vanilla custard, caramelised sugar, fresh berries.', price: 18 },
    { id: 7, category: 'Desserts', name: 'Valrhona Chocolate Soufflé', desc: 'Dark chocolate soufflé, vanilla ice cream.', price: 22 },
    { id: 8, category: 'Drinks', name: 'Sommelier Wine Pairing', desc: 'Four curated wines paired with your meal.', price: 65 },
  ]
  res.json(menu)
})

// ─── Reservation Route ─────────────────────────────────────────
app.post('/api/reservation', (req, res) => {
  const { name, email, phone, date, guests, message } = req.body
  if (!name || !email || !date)
    return res.status(400).json({ message: 'Name, email and date are required.' })

  const reservation = { id: Date.now().toString(), name, email, phone, date, guests, message, createdAt: new Date().toISOString() }
  reservations.push(reservation)
  console.log('📋 New Reservation:', reservation)
  res.status(201).json({ message: 'Reservation received! We will confirm shortly.', reservation })
})

// ─── Protected: My Reservations ────────────────────────────────
app.get('/api/reservations/mine', authMiddleware, (req, res) => {
  const mine = reservations.filter(r => r.email === req.user.email)
  res.json(mine)
})

// ─── Health Check ──────────────────────────────────────────────
app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }))

// ─── Start ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🍽️  La Maison API running at http://localhost:${PORT}`)
})
