import React from 'react'
import Signup from './page/SignUp'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Login from './page/Login'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/signup' element={<Signup />}/>
      <Route path='/login' element={<Login />}/>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App