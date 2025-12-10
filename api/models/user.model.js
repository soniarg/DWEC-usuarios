import connection from '../config/db.js'
import bcrypt from 'bcrypt'

export const createUserDB = async ({ name, password, role }) => {
    const salt = await bcrypt.genSalt()
    const hashedPassword = await bcrypt.hash(password, salt)
    const [result] = await connection.query(
        'INSERT INTO users(name, password, role) VALUES (?, ?, ?)',
        [name, hashedPassword, role]
    )
    return result
}

export const getUsersDB = async () => {
    const [results] = await connection.query('SELECT name, role FROM users')
    return results
}
