import express from 'express'
import apiRoutes from './routes/api.js'
import guiRoutes from './routes/gui.js'
import { buildIndex } from './services/indexService.js'
import path from 'path'

const app = express()
const PORT = 8080

// Middleware
app.use(express.json()) // ersätter body-parser
app.use(express.urlencoded({ extended: true })) // ersätter body-parser
app.use(express.static(path.join(process.cwd(), 'public'))) // statiska filer (JS, CSS)

// Bygg index vid start
buildIndex('wikipedia/Words')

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
