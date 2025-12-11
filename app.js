// import express from 'express'
// import cookieParser from 'cookie-parser'
// import 'dotenv/config'
const express = require('express');
const cors = require("cors");
// Importamos las rutas
// import authRoutes from './routes/auth.routes.js'
// import userRoutes from './routes/user.routes.js'




const app = express()

const port = 3000

// app.use(express.json())
// app.use(cookieParser())

// --- MIDDLEWARES ---
app.use(cors()) // 2. SEGUNDO habilitamos CORS para Vue
app.use(express.json())
app.use(express.urlencoded({ extended: true })) // Recomendado para formularios

require("./api/routes/task.routes.js")(app);

// // Todo lo que esté en authRoutes empezará por raíz (ej: /login)
// app.use('/', authRoutes) 

// // Todo lo que esté en userRoutes empezará por /api/users
// app.use('/api/users', userRoutes)

// // --- ERROR HANDLER ---
// function errorHandler(err, req, res, next) {
//     const status = err?.status || 500
//     const message = err?.message || "Internal Server Error"
//     res.status(status).json({ error: message })
// }

// app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
})