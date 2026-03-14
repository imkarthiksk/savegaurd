import { useEffect, useState } from "react"
import API from "../services/api"
import AddGoal from "../components/AddGoal"
import GoalCard from "../components/GoalCard"

function Dashboard() {

const [goals,setGoals] = useState([])

const loadGoals = async()=>{
const res = await API.get("/goals")
setGoals(res.data)
}

useEffect(()=>{
loadGoals()
},[])

const totalGoals = goals.length
const totalTarget = goals.reduce((sum,g)=>sum + g.targetAmount,0)
const totalSaved = goals.reduce((sum,g)=>sum + g.savedAmount,0)

return(

<div style={{background:"#f5f7fb",minHeight:"100vh"}}>

<div className="container py-4" style={{maxWidth:"1200px"}}>

{/* HEADER */}

<div className="mb-4">
<h2 className="fw-bold text-dark">SaveGuard Dashboard</h2>
<p className="text-muted">
Manage your savings goals and track progress
</p>
</div>


{/* STAT CARDS */}

<div className="row g-3 mb-4">

<div className="col-md-4">

<div className="card text-white shadow border-0"
style={{background:"linear-gradient(135deg,#4e73df,#224abe)"}}>

<div className="card-body">
<h6>Total Goals</h6>
<h2 className="fw-bold">{totalGoals}</h2>
</div>

</div>

</div>


<div className="col-md-4">

<div className="card text-white shadow border-0"
style={{background:"linear-gradient(135deg,#1cc88a,#13855c)"}}>

<div className="card-body">
<h6>Total Saved</h6>
<h2 className="fw-bold">₹ {totalSaved}</h2>
</div>

</div>

</div>


<div className="col-md-4">

<div className="card text-white shadow border-0"
style={{background:"linear-gradient(135deg,#f6c23e,#dda20a)"}}>

<div className="card-body">
<h6>Total Target</h6>
<h2 className="fw-bold">₹ {totalTarget}</h2>
</div>

</div>

</div>

</div>


{/* ADD GOAL */}

<div className="card shadow-sm border-0 mb-4">

<div className="card-body">

<h5 className="fw-bold mb-3">
Create New Goal
</h5>

<AddGoal loadGoals={loadGoals}/>

</div>

</div>


{/* GOALS */}

<h5 className="fw-bold mb-3">
Your Goals
</h5>

<div className="row g-4">

{goals.map(goal=>(
<div className="col-lg-4 col-md-6" key={goal._id}>

<GoalCard
goal={goal}
loadGoals={loadGoals}
/>

</div>
))}

</div>

</div>

</div>

)

}

export default Dashboard