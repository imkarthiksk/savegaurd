import { useEffect, useState } from "react"
import API from "../services/api"

function WithdrawTimer({ goal, loadGoals }) {

const [time, setTime] = useState(30)
const [amount, setAmount] = useState("")

useEffect(() => {

if (time > 0) {

const timer = setTimeout(() => {
setTime(time - 1)
}, 1000)

return () => clearTimeout(timer)

}

}, [time])

const withdraw = async () => {

await API.post(`/goals/withdraw/${goal._id}`, {
amount: Number(amount)
})

setAmount("")
loadGoals()
}

return (

<div className="mt-3">

<div className="alert alert-danger py-2">
Wait <strong>{time}</strong> seconds before withdrawing
</div>

{time === 0 && (

<div className="d-flex gap-2">

<input
className="form-control"
placeholder="Amount"
value={amount}
onChange={(e) => setAmount(e.target.value)}
/>

<button
onClick={withdraw}
className="btn btn-danger">

Confirm Withdraw

</button>

</div>

)}

</div>

)
}

export default WithdrawTimer