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

    <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">

      <h2 className="text-xl font-bold mb-4 text-gray-700">
        Create Saving Goal
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Goal Name (Ex: Buy Mobile)"
          className="border w-full p-2 mb-3 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Target Amount"
          className="border w-full p-2 mb-4 rounded"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
        />

        <button
          className="bg-blue-500 hover:bg-blue-600 text-white w-full py-2 rounded"
        >
          Add Goal
        </button>

      </form>

    </div>

  )
}

export default AddGoal