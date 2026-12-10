import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../Login/Login.css"; // same css login ka

const Signup = () => {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [showPopup,setShowPopup] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async(e)=>{
    e.preventDefault();

    try{

      const response = await fetch("http://localhost:4000/auth/signup",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          name,
          email,
          password
        })
      });

      const data = await response.json();

      if(!response.ok){
        setError(data.message || "Signup failed");
        return;
    }
    setShowPopup(true);
    setTimeout(()=>{
        navigate("/login");
    },1500);

    }catch(err){
      setError("Server error");
    }
  }

  return (

    <div className="login-container">

      <div className="login-card">

        <h2>Signup</h2>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
          />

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

          {error && <p style={{color:"red"}}>{error}</p>}

          <button type="submit">Signup</button>

        </form>
        {showPopup && (
            <div className="popup">
                <div className="popup-content">
                    <h4>Signup Successful!</h4>
                </div>
            </div>
        )}

        <p>
          Already have an account? 
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>
  );
};

export default Signup;