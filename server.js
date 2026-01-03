import express from 'express'
import bodyParser from 'body-parser'
import apiRoutes from './routes/api.js'
import guiRoutes from './routes/gui.js'
import path from 'path'

const app = express()
const PORT = 8080

// Middleware
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static(path.join(process.cwd(), 'public'))) // för statiska filer (JS, CSS)

// Routers
app.use('/api', apiRoutes)
app.use('/', guiRoutes)

// Felhantering
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
