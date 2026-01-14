import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Skills from './Skills'
import Project from './Project'
import Contact from './Contact'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/Home' element={<Home/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Skills' element={<Skills/>} />
        <Route path='/Project' element={<Project/>} />
        <Route path='/Contact' element={<Contact/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App

