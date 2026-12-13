import validator from 'validator'
import { dbFunction } from '../db/db.js'
import bcrypt from 'bcryptjs'

export async function registerAuth(req,res) {
    let { fullName , email , username , password } = req.body

    
    if(!fullName || !email || !username || !password){
        return res.status(400).json({error : "Required all field!"})
    }

    fullName = fullName.trim()
    email = email.trim()
    username = username.trim()

    const isValidEmail = validator.isEmail(email)
    if(!isValidEmail){
        return res.status(400).json({error : "Invalid Email Format"})
    }

    const isValidUsername = /^[a-zA-Z0-9_-]{1,20}$/.test(username)
    if(!isValidUsername){
        return res.status(400).json({error : 'Username must be 1-20 characters, using letters, numbers, _ or -.'})
    }

    if(password.length < 8){
        return res.status(400).json({error : "Password must be at least 8 characters long"})
    }

    try{
        const db = await dbFunction()

        const existing = await db.get(`SELECT id from users where username = ? OR email = ?` , [username , email])
        if(existing){
            return res.status(400).json({error: "Email or username already in use."})
        }
        const hashed = await bcrypt.hash(password,10)
        const result =  await db.run(`INSERT INTO users(name , email , username , password) VALUES(? , ? , ? , ?)`,[fullName , email , username , hashed])
        return res.status(201).json({message:"User Registered Sucesfully"})
    }
    catch(err){
        console.error('Registration error' , err.message)
        res.status(500).json({ error: 'Registration failed. Please try again.' })
    }
}

export async function loginAuth(req,res) {
    let { username , password } = req.body

    if(!username || !password){
        return res.status(400).json({error : "All Fields Required!"})
    }

    username = username.trim()

    try{
        const db = await dbFunction()
        const user = await db.get(`SELECT * FROM users WHERE username = ?`,[username])
        if(!user){
            return res.status(401).json({error : "Invalid Credentials!"})
        }

        const isValid =  await bcrypt.compare(password,user.password)
        if(!isValid){
            return res.status(401).json({error : "Invalid Credentials!"})
        }
        req.session.userId = user.id
        return res.json({message : "Logged in"})
    }
    catch(err){
        console.error('Login error',err.message)
        res.status(500).json({error : "Login Error. Please try again"})
    }
}

export async function logout(req,res) {
    req.session.destroy( ()=>{
        return res.json({message : "Logged out"})
    })
}