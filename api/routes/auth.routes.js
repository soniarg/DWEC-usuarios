import { Router } from 'express'
import { login } from '../controllers/auth.controller.js'

const router = Router()

router.post('/login', login)

// Logout
router.post('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: 'Strict',
        path: '/' // importante que coincida con la cookie original
    })
    res.json({ msg: 'Logout correcte' })
})

export default router