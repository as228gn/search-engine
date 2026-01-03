import express from 'express'
import { SearchController } from '../controllers/SearchController.js'

const router = express.Router()
const controller = new SearchController()

// GET /api/users
router.get('/search', (req, res, next) => controller.searchWord(req, res, next))

export default router
