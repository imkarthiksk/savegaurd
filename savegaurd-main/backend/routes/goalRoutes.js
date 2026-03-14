import express from "express"
import authMiddleware from "../middleware/authMiddleware.js"

import {
  createGoal,
  getGoals,
  addMoney,
  withdrawMoney
} from "../controllers/goalController.js"

const router = express.Router()

router.post("/", authMiddleware, createGoal)

router.get("/", authMiddleware, getGoals)

router.post("/add/:id", authMiddleware, addMoney)

router.post("/withdraw/:id", authMiddleware, withdrawMoney)

export default router