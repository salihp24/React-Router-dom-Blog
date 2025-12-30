import {useNavigate} from "react-router-dom"

import React from 'react'

function Register() {
    const navigate=useNavigate()
    const handleSub=(e)=>{
        e.preventDefault();
        navigate("/Login")
    }
  return (
    <div>
        <h2>Register</h2>
        <form  onSubmit={handleSub}>
            <input type="text" name="" id="" placeholder="Username" />
            <br/>
            <input type="text" placeholder="Password" />
            <br/>
            <button type="submit">Register</button>
        </form>
    </div>
  )
}

export default Register