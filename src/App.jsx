import React from 'react'
import './App.css'
import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import Success from './Pages/Success'
import Error from './Pages/Error'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/success' element={<Success />} />

      <Route path='*' element={<Error />} />
    </Routes>
    </>
  )
}

export default App