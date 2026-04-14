import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './components/nav/nav'

function App() {
 return (
  <>
  <Nav/>

  <Routes>
    <Route path='/'/>
    <Route path='/test'/>
    <Route path='/game'/>
    <Route path='/auth'/>
    <Route path='*' 
    element=
    {<h1 style={{color:"red", display:"flex", justifyContent:"center", fontSize:"40px"}}>
      Erorr 404, page was not found
    </h1>}/>
  </Routes>
  </>
 ) 
}

export default App
