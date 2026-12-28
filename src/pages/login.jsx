import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../components/authification";

function Login() {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [message, setmessage] = useState("");
    const navigate=useNavigate()
    const { login } = useAuth();

    function handlelogin(event) {
        event.preventDefault();

        setmessage("");

        if (email.trim() === "") {
            setmessage("Please enter your email");
        } 
        else if (password.trim() === "") {
            setmessage("Please enter your password");
        }
        else {
            login();
            navigate("/");
        }
    }

    return (
        <section className="auth-page">
            <h1>Login</h1>
            <p>welcome back to our website</p>
            <form onSubmit={handlelogin}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setemail(e.target.value)}
                    placeholder="enter the email"
                />
                 <input
                    type="password"
                    value={password}
                    onChange={(e) => setpassword(e.target.value)}
                    placeholder="enter the password"
                />
                {message && <p>{message}</p>}
                <span className="auth-page__help">Forgot password?</span>
                <button type="submit">
                    login
                </button>
                    <p className="auth-page__switch">
                        Don&apos;t have an account? <Link to="/signup">Sign up</Link>
                    </p>
            </form>
        </section>
    );
}
export default Login;