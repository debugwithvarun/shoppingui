import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import LoginPage from './pages/Login'
import CustomerCareService from './pages/Customer'

const App = () => {
  const [showMenu,setShowMenu]=useState(false)
  return (
    <Routes>
      <Route path='/' element={<Home showMenu={showMenu} setShowMenu={setShowMenu} />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/customer' element={<CustomerCareService showMenu={showMenu} setShowMenu={setShowMenu}/>} />
    </Routes>
  )
}

export default App