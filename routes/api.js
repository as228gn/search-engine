import express from 'express'
import { HomeController } from '../controllers/HomeController.js'

const router = express.Router()
const controller = new HomeController()

// GET /api/users
router.get('/users', (req, res, next) => controller.getUsers(req, res, next))

// POST /api/recommendations
router.post('/recommendations', (req, res, next) => controller.getRecommendations(req, res, next))

export default router
