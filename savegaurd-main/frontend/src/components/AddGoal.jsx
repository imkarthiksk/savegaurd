import { useState } from "react"
import API from "../services/api"

function AddGoal({ loadGoals }) {

  const [title, setTitle] = useState("")
  const [targetAmount, setTargetAmount] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title || !targetAmount) {
      alert("Please enter goal details")
      return
    }

    try {

      await API.post("/goals", {
        title,
        targetAmount: Number(targetAmount)
      })

      setTitle("")
      setTargetAmount("")

      loadGoals()

    } catch (error) {
      console.log(error)
    }
  }

  return (

    <div className="card shadow mb-4">

      <div className="card-body">

        <h5 className="card-title mb-3">
          Create Saving Goal
        </h5>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <input
              type="text"
              placeholder="Goal Name (Ex: Buy Mobile)"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <input
              type="number"
              placeholder="Target Amount"
              className="form-control"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Add Goal
          </button>

        </form>

      </div>

    </div>

  )
}

export default AddGoal