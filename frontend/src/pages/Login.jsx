import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../services/api"

function Login(){

const navigate = useNavigate()

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleLogin = async(e)=>{

e.preventDefault()

const res = await API.post("/auth/login",{email,password})

localStorage.setItem("token",res.data.token)

navigate("/dashboard")
}

return(

<div className="flex justify-center items-center h-screen">

<form
onSubmit={handleLogin}
className="bg-white p-8 shadow rounded w-96">

<h2 className="text-2xl font-bold mb-4">
Login
</h2>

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
className="bg-green-500 text-white w-full py-2 rounded">

Login

</button>

</form>

</div>

)
}

export default Login