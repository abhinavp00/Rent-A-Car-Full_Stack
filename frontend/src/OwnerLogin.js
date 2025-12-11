import React, { useState } from "react";
import { useNavigate,Route,Routes,Link } from "react-router-dom";
import "./OwnerLogin.css";
import axios from "axios";

function OwnerLogin() {
    
    const BASE_URL = "http://127.0.0.1:8000/api/owner/";
    const navigate = useNavigate();
    const [username,setUsername] =useState("");
    const [password,setPassword] = useState("");

    const handleLogin = async (e) =>{
      e.preventDefault();
      try{
        const res = await axios.get(BASE_URL,{
          params:{username:username}
        });
        const user = res.data.find(u => u.username===username && u.password === password);
        if (user){
          alert("Login Successfully");
          navigate("/home");

        }else{
          alert("invalid Username or Password..!")
        }
      } catch (err) {
        console.error(err);
        alert("Something went Wrong!")
      }
    };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2 className="login-title">
          Owner Login
          <sub>Rent-A-Car</sub>
        </h2>

        <hr />

        <form className="login-form" onSubmit={handleLogin}>
          <label>Username:</label>
          <input
            type="text"
            placeholder="Enter Your Username"
            className="item"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />

          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter Your Password"
            className="item"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit" className="login-btn" >Login</button>
        </form>
        <p className="login-p">"New owner..!? Set up your showroom now!"</p>
        <Link className="nav-link" to="/reg">Register as Owner</Link>

      </div>
    </div>
  );
}
export default OwnerLogin;

