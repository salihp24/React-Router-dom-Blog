import React from 'react'
import { useNavigate } from 'react-router-dom'


function Login() {
    const navigate=useNavigate()

    const handleLog=(e)=>{
        e.preventDefault()
        navigate("/Home")
    }
  return (
    <div>
        <h2>Login Page</h2>
        <form onSubmit={handleLog}>
            <input type="text" placeholder='Username'/>
            <br/>
            <input type="text" placeholder='Password'/>
            <br/>
            <button type='submit'>Login</button>
        </form>
    </div>
  )
}

export default Login