import { dbFunction } from '../db/db.js'

export async function getCurrentUser(req,res) {
        try{
            const db = await dbFunction()

            if(!req.session.userId){
                return res.status(401).json({isLoggedIn : false})
            }

            const user = await db.get(`SELECT name from users WHERE id= ?`,[req.session.userId])
            res.json({isLoggedIn : true , name : user.name})
        }
        catch(err){
            console.error('getCurrentUser error:', err)
            res.status(500).json({ error: 'Internal server error' })
        }
    }
 