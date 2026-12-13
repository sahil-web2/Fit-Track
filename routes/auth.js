import express from 'express'
import { registerAuth , loginAuth , logout } from '../controllers/authController.js'

export const authRouter = express.Router()

authRouter.post('/register',registerAuth)
authRouter.post('/login',loginAuth)
authRouter.get('/logout',logout)