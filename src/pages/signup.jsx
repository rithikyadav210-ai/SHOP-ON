import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Signup(){
    const navigate=useNavigate()
    const[email,setemail]=useState("")
    const[password,setpassword]=useState("")
    const[confirmpassword,setconfirmedpassword]=useState("")
    const[message,setmessage]=useState("")
    const[name,setname]=useState("")
    function handleSubmit(event){
        event.preventDefault();
        if(email.trim()===""){
            setmessage("enter Email")
        }else if(password.trim()===""){
            setmessage("enter the password")
        }else if(password!==confirmpassword){
            setmessage("the password is different")
        }else if(name.trim()===""){
            setmessage("enter the name")
        }
        else{
            setmessage("signup successful")
            navigate("/login")

        }
    }
    return(
        <section className="auth-page">
            <h1>Sign up</h1>
            <form onSubmit={handleSubmit}>
                <input type="text"
                value={name}
                placeholder="enter the name"
                onChange={(e)=>setname(e.target.value)}></input>
                <input 
                type="email"
                value={email}
                placeholder="Enter the email"
                onChange={(e)=>setemail(e.target.value)}>
                </input>
                <input
                type="password"
                value={password}
                placeholder="enter the password"
                onChange={(e)=>setpassword(e.target.value)}
                ></input>
                <input 
                type="password"
                placeholder="confirmpassord"
                value={confirmpassword}
                onChange={(e)=>setconfirmedpassword(e.target.value)}></input>
                {message&&<p>{message}</p>}
                <button type="submit">sign up</button>
                <p className="auth-page__switch">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
                
            </form>
        </section>
    )
}export default Signup