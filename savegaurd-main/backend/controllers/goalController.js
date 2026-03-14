import Goal from "../models/Goal.js"

export const createGoal = async (req, res) => {

  const { title, targetAmount } = req.body

  try {

    const goal = await Goal.create({
      userId: req.user.id,
      title,
      targetAmount
    })

    res.json(goal)

  } catch (error) {
    res.status(500).json(error)
  }

}

export const getGoals = async (req, res) => {

  try {

    const goals = await Goal.find({ userId: req.user.id })

    res.json(goals)

  } catch (error) {
    res.status(500).json(error)
  }

}

export const addMoney = async (req, res) => {

  const amount = Number(req.body.amount)

  try {

    const goal = await Goal.findById(req.params.id)

    if (!goal) {
      return res.status(404).json({ message: "Goal not found" })
    }

    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" })
    }

    // Ensure savedAmount always has a number
    const currentAmount = Number(goal.savedAmount) || 0

    goal.savedAmount = currentAmount + amount

    await goal.save()

    res.json(goal)

  } catch (error) {
    console.error(error)
    res.status(500).json(error)
  }

}

export const withdrawMoney = async (req, res) => {
  try {

    const goal = await Goal.findById(req.params.id)

    if (!goal) {
      return res.status(404).json({ message: "Goal not found" })
    }

    if (goal.status === "WITHDRAWN") {
      return res.status(400).json({ message: "Already withdrawn" })
    }

    goal.status = "WITHDRAWN"
    goal.savedAmount = 0

    await goal.save()

    res.json(goal)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Withdraw failed" })
  }
}