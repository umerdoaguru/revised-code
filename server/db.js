import mysql from 'mysql';
import dotenv from 'dotenv';

dotenv.config();

const db = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER,
    password:process.env.PASSWORD,
    database:process.env.DATABASE,

});

db.connect((err)=>{
    if(err) {
        console.error("DB Connection Failed",err);
        
    } else{
        console.log("Connected to db");
    }
})

export default db;