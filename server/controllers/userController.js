import db from '../db.js';

export const getUser = (req,res) =>{
const sql = 'SELECT * FROM users';
db.query(sql,(err,result) =>{

    if(err) return res.status(500).json({ error: err});
    return res.json(result);
}


)
}