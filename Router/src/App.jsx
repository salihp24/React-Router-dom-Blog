import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Register from './Register'
import Login from './Login'
import Home from './Home'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Register/>}/>
          <Route path='/Login' element={<Login/>}/>
          <Route path='/Home' element={<Home/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App