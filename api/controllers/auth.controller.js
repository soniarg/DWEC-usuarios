import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import connection from '../config/db.js' // Fíjate en la ruta ../

const SECRET = 'mi_clave_secreta'

export const login = async (req, res, next) => {
    try {
        const { name, password } = req.body

        if (!name || !password) {
            return res.status(400).json({ error: "Falten camps" });
        }

        const [results] = await connection.query(
            'SELECT * FROM users WHERE name = ?',
            [name]
        )

        if (!results.length)
            return res.status(401).send("Usuari no existeix")

        const user = results[0]
        const ok = await bcrypt.compare(password, user.password)

        if (!ok)
            return res.status(401).send("Contrasenya incorrecta")

        const token = jwt.sign(
            { name: user.name, role: user.role },
            SECRET,
            { expiresIn: '1h' }
        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "strict",
            maxAge: 3600000
        })

        res.json({ msg: "Login correcte" })
    } catch (err) {
        next(err)
    }
}