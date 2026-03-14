import { useState } from "react"
import API from "../services/api"
import WithdrawTimer from "./WithdrawTimer"

function GoalCard({ goal, loadGoals }) {

  const [amount, setAmount] = useState("")
  const [showTimer, setShowTimer] = useState(false)

  const isCompleted = goal.savedAmount >= goal.targetAmount
  const isWithdrawn = goal.status === "WITHDRAWN"

  const progress = Math.min(
    (goal.savedAmount / goal.targetAmount) * 100,
    100
  )

  const addMoney = async () => {

    if (!amount || Number(amount) <= 0) return

    await API.post(`/goals/add/${goal._id}`, {
      amount: Number(amount)
    })

    setAmount("")
    loadGoals()
  }

  const handleWithdraw = async () => {

    if (isCompleted) {

      const confirmWithdraw = window.confirm(
        "Goal completed. Do you want to withdraw the amount?"
      )

      if (!confirmWithdraw) return

      await API.post(`/goals/withdraw/${goal._id}`)
      loadGoals()

    } else {

      setShowTimer(true)

    }

  }

  return (

    <div className="card shadow-sm">

      <div className="card-body">

        <h5 className="card-title fw-bold">

          {goal.title}

          {isCompleted && !isWithdrawn && (
            <span className="badge bg-success ms-2">
              Completed
            </span>
          )}

          {isWithdrawn && (
            <span className="badge bg-secondary ms-2">
              Withdrawn
            </span>
          )}

        </h5>

        <p className="text-muted">
          Saved ₹{goal.savedAmount} / ₹{goal.targetAmount}
        </p>

        <div className="progress mb-3">

          <div
            className={`progress-bar ${isCompleted ? "bg-success" : "bg-primary"}`}
            style={{ width: `${progress}%` }}
          >

            {Math.round(progress)}%

          </div>

        </div>

        {/* Add Money */}

        <div className="d-flex gap-2 mb-3">

          <input
            className="form-control"
            type="number"
            placeholder="Amount"
            value={amount}
            disabled={isCompleted || isWithdrawn}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            onClick={addMoney}
            className="btn btn-success"
            disabled={isCompleted || isWithdrawn}
          >
            Add
          </button>

        </div>

        {/* Withdraw */}

        <button
          onClick={handleWithdraw}
          className="btn btn-danger w-100"
          disabled={isWithdrawn}
        >
          Withdraw
        </button>

        {/* Timer */}

        {showTimer && !isCompleted && !isWithdrawn && (
          <WithdrawTimer
            goal={goal}
            loadGoals={loadGoals}
          />
        )}

      </div>

    </div>
  )
}

export default GoalCard