const {pgQuery} = require('../config/db')

const createUser = async(req, res, next) => {
    const {username, email, password} = req.body;
    try{
        const result = await pgQuery(`INSERT INTO users(username, email, password) VALUES($1, $2, $3) RETURNING *`, [username, email, password])
        return res.status(201).json({message: 'user created succesfully!', user: result.rows})
    }catch(err){
        return next(err)
    }
}

const getAllUsers = async(req, res, next) => {
    try{
        const result = await pgQuery(`SELECT * FROM users`)
        return res.status(200).json({users: result.rows})
    }catch(err){
        return next(err)
    }
}

const getUserById = async(req, res, next) => {
    const {id} = req.params;
    try{
        const result = await pgQuery(`SELECT * FROM users WHERE user_id = $1`, [id])
        return res.status(200).json({user: result.rows})
    }catch(err){
        return next(err)
    }
}

const deleteUser = async(req, res, next) => {
    const {id} = req.params;
    try{
        const result = await pgQuery(`DELETE FROM users WHERE user_id = $1`, [id])
        return res.status(200).json({message: 'user deleted succesfully!'})
    }catch(err){
        return next(err)
    }
}



module.exports = createUser