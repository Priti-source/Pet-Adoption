import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const UserDashboard = () => {

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [pets,setPets] = useState([]);

  useEffect(()=>{

    const fetchPets = async()=>{

      try{

        const res = await fetch(`http://localhost:4000/userPets/${user.user._id}`);

        const data = await res.json();

        setPets(data);

      }catch(err){
        console.log(err);
      }

    }

    fetchPets();

  },[])

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logout Successfully!");
    navigate("/login");
  };

  return (

    <div className="dashboard-container">

      <h2>User Dashboard</h2>

      <div className="dashboard-card">

        <h3>Profile Information</h3>

        <p><b>Name:</b> {user.user.name}</p>
        <p><b>Email:</b> {user.user.email}</p>

        <button onClick={()=>navigate("/profile")} className="dash-btn">
          Edit Profile
        </button>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>

      </div>

      

      

    </div>
  );
};

export default UserDashboard;