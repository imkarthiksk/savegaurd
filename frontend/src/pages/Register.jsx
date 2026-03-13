import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../services/api"

function Register(){

const navigate = useNavigate()

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleSubmit = async(e)=>{
e.preventDefault()

await API.post("/auth/register",{name,email,password})

navigate("/")
}

return(

<div className="flex justify-center items-center h-screen">

<form
onSubmit={handleSubmit}
className="bg-white p-8 shadow rounded w-96">

<h2 className="text-2xl font-bold mb-4">
Register
</h2>

<input
className="border p-2 w-full mb-3"
placeholder="Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
className="border p-2 w-full mb-3"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
className="bg-blue-500 text-white w-full py-2 rounded">

Register

</button>

</form>

</div>

)
}

export default Register