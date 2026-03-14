import { Link } from "react-router-dom"

function Home() {

return (

<div>

{/* HERO SECTION */}

<section
style={{
background:"linear-gradient(135deg,#4e73df,#1cc88a)",
color:"white"
}}
className="text-center py-5">

<div className="container py-5">

<h1 className="display-3 fw-bold">
SaveGuard
</h1>

<p className="lead mt-3 fs-4">
Smart Goal-Based Savings Tracker
</p>

<p className="mt-3">
Create savings goals, track progress, and withdraw only when the timer allows.
</p>

<div className="mt-4">

<Link to="/register" className="btn btn-light btn-lg me-3 shadow">
Get Started
</Link>

<Link to="/" className="btn btn-outline-light btn-lg">
Login
</Link>

</div>

</div>

</section>


{/* FEATURES */}

<section className="py-5" style={{background:"#f8f9fc"}}>

<div className="container">

<h2 className="text-center fw-bold mb-5">
Powerful Features
</h2>

<div className="row g-4">

<div className="col-md-4">

<div className="card border-0 shadow h-100 text-center p-4">

<h1>🎯</h1>

<h5 className="fw-bold mt-3">
Goal Based Saving
</h5>

<p className="text-muted">
Create multiple saving goals and manage your financial targets easily.
</p>

</div>

</div>


<div className="col-md-4">

<div className="card border-0 shadow h-100 text-center p-4">

<h1>⏳</h1>

<h5 className="fw-bold mt-3">
Secure Withdraw Timer
</h5>

<p className="text-muted">
Withdraw money only after the timer expires to prevent impulsive spending.
</p>

</div>

</div>


<div className="col-md-4">

<div className="card border-0 shadow h-100 text-center p-4">

<h1>📈</h1>

<h5 className="fw-bold mt-3">
Progress Tracking
</h5>

<p className="text-muted">
Visualize how close you are to achieving your financial goals.
</p>

</div>

</div>

</div>

</div>

</section>


{/* HOW IT WORKS */}

<section className="py-5">

<div className="container">

<h2 className="text-center fw-bold mb-5">
How It Works
</h2>

<div className="row text-center g-4">

<div className="col-md-4">

<div className="p-4">

<h1>1️⃣</h1>

<h5 className="fw-bold mt-2">
Create Goal
</h5>

<p className="text-muted">
Set a savings target for something important to you.
</p>

</div>

</div>


<div className="col-md-4">

<div className="p-4">

<h1>2️⃣</h1>

<h5 className="fw-bold mt-2">
Add Money
</h5>

<p className="text-muted">
Deposit money gradually and build your savings.
</p>

</div>

</div>


<div className="col-md-4">

<div className="p-4">

<h1>3️⃣</h1>

<h5 className="fw-bold mt-2">
Withdraw Smartly
</h5>

<p className="text-muted">
Withdraw funds once the lock timer is complete.
</p>

</div>

</div>

</div>

</div>

</section>


{/* CTA */}

<section
className="text-center py-5"
style={{
background:"linear-gradient(135deg,#1cc88a,#36b9cc)",
color:"white"
}}>

<div className="container">

<h2 className="fw-bold">
Start Saving Smarter Today
</h2>

<p className="mt-3">
Join SaveGuard and build better financial habits.
</p>

<Link to="/register" className="btn btn-light btn-lg mt-3 shadow">
Create Account
</Link>

</div>

</section>


{/* FOOTER */}

<footer className="bg-dark text-white text-center py-3">

<p className="mb-0">
© 2026 SaveGuard • Smart Saving App
</p>

</footer>

</div>

)

}

export default Home