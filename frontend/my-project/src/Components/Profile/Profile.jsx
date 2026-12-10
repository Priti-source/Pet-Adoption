import React, { useEffect, useState } from "react";
import "./Profile.css";

const Profile = () => {

  const [user,setUser] = useState({});
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");

  const storedUser = JSON.parse(localStorage.getItem("user"));

  useEffect(()=>{

    const fetchProfile = async()=>{

      const response = await fetch(`http://localhost:4000/api/users/profile/${storedUser.user._id}`);
      const data = await response.json();

      setUser(data);
      setName(data.name);
      setEmail(data.email);
    }

    fetchProfile();

  },[]);

  const handleUpdate = async(e)=>{
    e.preventDefault();

    const response = await fetch(`http://localhost:4000/api/users/profile/${storedUser.user._id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        name,
        email
      })
    });

    const data = await response.json();

    alert("Profile Updated Successfully");

    setUser(data);
  }

  const handleLogout = ()=>{
    localStorage.removeItem("user");
    window.location.href="/login";
  }

  return (

    <div className="profile-container">

      <div className="profile-card">

        <h2>User Profile</h2>

        <form onSubmit={handleUpdate}>

          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <button type="submit">Update Profile</button>

        </form>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;