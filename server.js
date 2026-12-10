import express from 'express'
import session from "express-session"
import { authRouter } from "./routes/auth.js"
const PORT = 8000

const app = express()

app.use(express.json())

// app.use(session({
//   secret: process.env.session_secret_key,
//   resave: false, 
//   saveUninitialized: false,
//   cookie: {
//     httpOnly: true,
//     secure: false,
//     sameSite: 'lax'
//   }
// }))

app.use(express.static('public'))

app.use('/api/auth',authRouter)


app.listen(PORT, () => { 
  console.log(`Server running at http://localhost:${PORT}`)
}).on('error', (err) => {
  console.error('Failed to start server:', err)
}) 