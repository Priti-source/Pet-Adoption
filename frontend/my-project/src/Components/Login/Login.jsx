import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [showPopup,setShowPopup] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async(e)=>{
    e.preventDefault();

    try{

      const response = await fetch("http://localhost:4000/auth/login",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if(!response.ok){
        setError(data.message || "Login failed");
        return;
      }

      // user data store
      localStorage.setItem("user",JSON.stringify(data));

      // popup show
      setShowPopup(true);

      setTimeout(()=>{
        navigate("/");
      },1500);

    }catch(err){
      setError("Server error");
    }
  }

  return (

    <div className="login-container">

      <div className="login-card">

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Login</button>

        </form>

        {showPopup && (
          <div className="popup">
            <div className="popup-content">
              <h3>Login Successful ✅</h3>
            </div>
          </div>
        )}

        <p>
          Don't have an account? 
          <Link to="/signup"> Signup</Link>
        </p>

      </div>

    </div>
  );
};

export default Login;