import bcrypt from 'bcrypt'
import connection from '../config/db.js'

export const createUser = async (req, res, next) => {
    try {
        const { name, password, role = 'user' } = req.body

        // Evitar que un usuario no admin cree admins
        if (role === 'admin' && req.user.role !== 'admin') {
            return res.status(403).json({ error: "No tens permisos per crear un admin" })
        }

        const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(password, salt)

        const results = await createUserDB({ name, password, role })

        res.status(200).json(results)
    } catch (err) {
        next(err)
    }
}


export const getUsers = async (req, res, next) => {
    try {
        const users = await getUsersDB()
        res.status(200).json(results)
    } catch (err) {
        next(err)
    }
}