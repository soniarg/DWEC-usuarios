import { Router } from 'express'
import { createUser, getUsers } from '../controllers/user.controller.js'
import { verifyToken, requireAdminToken } from '../middlewares/auth.middleware.js'

const router = Router()

// Ahora POST también usa verifyToken
router.post('/', verifyToken, createUser) 

// GET sigue igual, solo admins
router.get('/', verifyToken, requireAdminToken, getUsers)

export default router
