import express from 'express'
import bcrypt from 'bcrypt'
import connection from './db.js'
import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser'

const SECRET = 'mi_clave_secreta'
const app = express()
const port = 3000

const endpoint = '/api/users'

app.use(express.json())
app.use(cookieParser())

// -------------------------
// Middleware: verificar token
// -------------------------
const verifyToken = (req, res, next) => {
    const token = req.cookies.token
    if (!token) return res.status(401).send("Token requerit")

    try {
        const decoded = jwt.verify(token, SECRET)
        req.user = decoded
        next()
    } catch (err) {
        res.status(401).send("Token invàlid")
    }
}

// -------------------------
// Middleware: exigir rol admin
// -------------------------
const requireAdminToken = (req, res, next) => {
    if (req.user.role !== 'admin')
        return res.status(403).send("No tens permisos")

    next()
}

// -------------------------
// POST /login
// -------------------------
app.post('/login', async (req, res, next) => {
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

        // GUARDAR TOKEN EN COOKIE
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,      // true en producción HTTPS
            sameSite: "strict",
            maxAge: 3600000
        })

        res.json({ msg: "Login correcte" })
    } catch (err) {
        next(err)
    }
})


// -------------------------
// POST /api/users  (crear usuario)
// -------------------------
app.post(endpoint, async (req, res, next) => {
    try {
        const { name, password, role = 'user' } = req.body

        const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(password, salt)

        const [results] = await connection.query(
            'INSERT INTO users(name, password, role) VALUES(?, ?, ?)',
            [name, hashedPassword, role]
        )

        res.status(200).json(results)
    } catch (err) {
        next(err)
    }
})

// -------------------------
// GET /api/users (solo admin con token)
// -------------------------
app.get(endpoint, verifyToken, requireAdminToken, async (req, res, next) => {
    try {
        const [results] = await connection.query(
            'SELECT name, role FROM users'
        )

        res.status(200).json(results)
    } catch (err) {
        next(err)
    }
})

function errorHandler(err, req, res, next) {
    const status = err?.status || 500
    const message = err?.message || "Internal Server Error"
    res.status(status).json({ error: message })
}

app.use(errorHandler)

app.listen(port, () => {
    console.log(`http://localhost:${port}${endpoint}`)
})
