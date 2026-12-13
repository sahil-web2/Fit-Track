import 'dotenv/config'
import express from 'express'
import session from "express-session"
import SQLiteStoreFactory from 'connect-sqlite3'
import { authRouter } from "./routes/auth.js"
import { meRouter } from './routes/me.js'

const PORT = 8000
const SQLiteStore = SQLiteStoreFactory(session)
const app = express()

app.use(express.json())

app.use(session({
  store: new SQLiteStore({
    db : "sessions.sqlite",
    dir: "./"
  }),
  secret: process.env.SECRET_KEY,
  resave: false, 
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  }
}))

app.use(express.static('public'))
app.use('/api/auth', meRouter)
app.use('/api/auth',authRouter)


app.listen(PORT, () => { 
  console.log(`Server running at http://localhost:${PORT}`)
}).on('error', (err) => {
  console.error('Failed to start server:', err)
}) 