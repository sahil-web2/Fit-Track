import { dbFunction } from "./db/db.js";

async function createTable(){
    const db = await dbFunction()

    try{
        await db.exec(`
        CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        )
        `)
    }
    catch(err){
        console.error('Failed to create table' , err.message)
        throw err
    }
    finally{
        if(db){
            await db.close()
            console.log('Database connection closed')
        }
        
    }
    
}

createTable()
