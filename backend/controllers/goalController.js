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

  const { amount } = req.body

  try {

    const goal = await Goal.findById(req.params.id)

    goal.savedAmount += amount

    await goal.save()

    res.json(goal)

  } catch (error) {
    res.status(500).json(error)
  }

}

export const withdrawMoney = async (req, res) => {

  const { amount } = req.body

  try {

    const goal = await Goal.findById(req.params.id)

    if (goal.savedAmount < amount) {
      return res.status(400).json({ message: "Not enough balance" })
    }

    goal.savedAmount -= amount

    await goal.save()

    res.json(goal)

  } catch (error) {
    res.status(500).json(error)
  }

}