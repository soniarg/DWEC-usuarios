import jwt from 'jsonwebtoken'
import 'dotenv/config' // Para poder usar process.env

// ----------------------
// Definir SECRET
// ----------------------
const SECRET = process.env.JWT_SECRET || 'mi_clave_secreta' // fallback por si no hay .env

// ----------------------
// Generar token (jwt.sign)
// ----------------------
export const generateToken = (user) => {
    if (!user || !user.id || !user.name || !user.role) {
        throw new Error("Usuario inválido para generar token")
    }

    return jwt.sign(
        {
            id: user.id,
            name: user.name,
            role: user.role
        },
        SECRET,
        { expiresIn: '1h' }
    )
}

// ----------------------
// Middleware: verificar token
// ----------------------
export const verifyToken = (req, res, next) => {
    const token = req.cookies?.token
    if (!token) return res.status(401).send("Token requerit")

    try {
        const decoded = jwt.verify(token, SECRET)
        req.user = decoded
        next()
    } catch (err) {
        res.status(401).send("Token invàlid")
    }
}

// ----------------------
// Middleware: exigir rol admin
// ----------------------
export const requireAdminToken = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).send("No tens permisos")
    }
    next()
}
