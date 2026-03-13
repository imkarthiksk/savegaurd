import { useEffect,useState } from "react"
import API from "../services/api"

function WithdrawTimer({goal,loadGoals}){

const [time,setTime] = useState(30)
const [amount,setAmount] = useState("")

useEffect(()=>{

if(time>0){

setTimeout(()=>{

setTime(time-1)

},1000)

}

},[time])

const withdraw = async()=>{

await API.post(`/goals/withdraw/${goal._id}`,{
amount:Number(amount)
})

loadGoals()
}

return(

<div className="mt-3">

<p className="text-red-500">

Wait {time} seconds before withdrawing

</p>

{time===0 && (

<div>

<input
className="border p-1 mr-2"
placeholder="Amount"
onChange={(e)=>setAmount(e.target.value)}
/>

<button
onClick={withdraw}
className="bg-red-600 text-white px-3 py-1 rounded">

Confirm Withdraw

</button>

</div>

)}

</div>

)
}

export default WithdrawTimer