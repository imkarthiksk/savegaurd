import { useState } from "react"
import API from "../services/api"
import WithdrawTimer from "./WithdrawTimer"

function GoalCard({goal,loadGoals}){

const [amount,setAmount] = useState("")
const [showTimer,setShowTimer] = useState(false)

const addMoney = async ()=>{

await API.post(`/goals/add/${goal._id}`,{
amount:Number(amount)
})

loadGoals()
}

return(

<div className="bg-white p-4 shadow rounded">

<h3 className="font-bold text-lg">
{goal.title}
</h3>

<p>
Saved ₹{goal.savedAmount} / ₹{goal.targetAmount}
</p>

<div className="w-full bg-gray-200 h-3 rounded mt-2">

<div
className="bg-blue-500 h-3 rounded"
style={{
width:`${(goal.savedAmount/goal.targetAmount)*100}%`
}}
>

</div>

</div>

<input
className="border p-1 mt-3 mr-2"
placeholder="Amount"
onChange={(e)=>setAmount(e.target.value)}
/>

<button
onClick={addMoney}
className="bg-green-500 text-white px-3 py-1 rounded">

Add

</button>

<button
onClick={()=>setShowTimer(true)}
className="bg-red-500 text-white px-3 py-1 ml-2 rounded">

Withdraw

</button>

{showTimer &&

<WithdrawTimer
goal={goal}
loadGoals={loadGoals}
/>

}

</div>

)
}

export default GoalCard