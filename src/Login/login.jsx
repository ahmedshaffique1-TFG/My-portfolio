import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import './login.css'
function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
       const navigate = useNavigate()

    const submit = (e) => {
        e.preventDefault();
        const userData = {email, password };
        localStorage.setItem("user", JSON.stringify(userData));
        toast.success("Login successful!");
navigate("/")
    }
    return (
        <div className="main-container">
            <form onSubmit={submit}>
                <h1>Login</h1>
                <p>Please,Enter your credentials.</p>
                <br /><br />
                <label htmlFor="email">Email</label>
                <input type="email" required placeholder="Enter your Email....." onChange={(e) => setEmail(e.target.value)} />
                <br /><br />
                <label htmlFor="password">password</label>
                <input type="password" required placeholder="Enter your password....." onChange={(e) => setPassword(e.target.value)} />
                <br /><br />
                <button className="submit-btn" type="submit">Submit</button>
            </form>
        </div>
    )
}
export default Login