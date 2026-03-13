import { useEffect, useState } from "react"
import API from "../services/api"
import AddGoal from "../components/AddGoal"
import GoalCard from "../components/GoalCard"

function Dashboard() {

    const [goals, setGoals] = useState([])
    const [title, setTitle] = useState("")
    const [target, setTarget] = useState("")

    const loadGoals = async () => {

        const res = await API.get("/goals")

        setGoals(res.data)

    }

    useEffect(() => {
        loadGoals()
    }, [])

    const createGoal = async () => {

        await API.post("/goals", {
            title,
            targetAmount: Number(target)
        })

        loadGoals()
    }

    return (

        <div className="p-10">

            <h1 className="text-3xl font-bold mb-6">
                SaveGuard Dashboard
            </h1>
            <AddGoal loadGoals={loadGoals} />

            <div className="bg-white p-4 shadow mb-6">

                <input
                    className="border p-2 mr-2"
                    placeholder="Goal Name"
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    className="border p-2 mr-2"
                    placeholder="Target Amount"
                    onChange={(e) => setTarget(e.target.value)}
                />

                <button
                    onClick={createGoal}
                    className="bg-blue-500 text-white px-4 py-2 rounded">

                    Create Goal

                </button>

            </div>

            <div className="grid grid-cols-3 gap-4">

                {goals.map(goal => (
                    <GoalCard
                        key={goal._id}
                        goal={goal}
                        loadGoals={loadGoals}
                    />
                ))}

            </div>

        </div>

    )
}

export default Dashboard