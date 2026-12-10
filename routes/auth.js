import express from 'express'
import { registerAuth , loginAuth } from '../controllers/authController.js'

export const authRouter = express.Router()

authRouter.post('/register',registerAuth)
authRouter.post('/login',loginAuth)