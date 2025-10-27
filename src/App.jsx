import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Form from './pages/Form'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Homepage />}></Route>
        <Route path='/form' element={<Form />}></Route>
      </Routes>
      {/* <Footer /> */}
    </>
  )
}

export default App
