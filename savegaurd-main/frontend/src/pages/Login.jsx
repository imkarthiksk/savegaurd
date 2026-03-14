import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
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

<div className="container">

<div className="row justify-content-center align-items-center vh-100">

<div className="col-md-4">

<div className="card shadow">

<div className="card-body">

<h3 className="text-center mb-4">
Login
</h3>

<form onSubmit={handleLogin}>

<div className="mb-3">
<input
type="email"
className="form-control"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>
</div>

<div className="mb-3">
<input
type="password"
className="form-control"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>
</div>

<button
type="submit"
className="btn btn-success w-100 mb-3">
Login
</button>

</form>

<div className="text-center">

<p className="mb-2">
Don't have an account?
</p>

<Link
to="/register"
className="btn btn-outline-primary w-100">
Register
</Link>

</div>

</div>

</div>

</div>

</div>

</div>

)
}

export default Login