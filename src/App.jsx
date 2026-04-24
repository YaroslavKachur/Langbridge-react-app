import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Nav from './components/nav/nav'
import Sidebar from './components/menu-aside/menu-aside'
import Test from './components/prüfung/test'
import Home from './components/main-content/home'
import TestA1 from './components/prüfung/test-a1'
import TestA2 from './components/prüfung/test-a2'
import TestB1 from './components/prüfung/test-b1'
import TipsTricks from './components/main-content/tips'

// English grammar pages 
import GrammarA0En from './components/main-content/english program/a0-level'
import GrammarA1En from './components/main-content/english program/a1-level'
import GrammarA2En from './components/main-content/english program/a2-level'
import GrammarB1En from './components/main-content/english program/b1-level'

// German 
const ComingSoon = () => (
     <section style={{
        backgroundColor:"#F9F9F9", 
        height:"640px", width:"1072px", 
        borderRadius:"25px",
        border: `solid 1px rgba(0, 0, 0, 0.3)`,
        overflowY: 'auto', 
        padding:'10px'}}
        >
  <h2 style={{ textAlign: "center", justifyContent:"center", marginTop: "2rem" }}>
    🚧 Coming soon / Kommt bald
  </h2>
  </section>
)

function App() {
  return (
    <div className='app'>
      <Nav />
      <div className='row'>
        <Sidebar />

        <Routes>
          {/* Головна */}
          <Route path='/' element={<Home />} />

          {/* English routes */}
          <Route path='/en/a0/grammar' element={<GrammarA0En />} />
          <Route path='/en/a1/grammar' element={<GrammarA1En />} />
          <Route path='/en/a2/grammar' element={<GrammarA2En />} />
          <Route path='/en/b1/grammar' element={<GrammarB1En />} />

          {/* Deutsch routes — заглушка */}
          <Route path='/de/*' element={<ComingSoon />} />

          {/* Тести */}
          <Route path='/test'   element={<Test />} />
          <Route path='/testa1' element={<TestA1 />} />
          <Route path='/testa2' element={<TestA2 />} />
          <Route path='/testb1' element={<TestB1 />} />

          {/* Інші */}
          
          <Route path='/tips'  element={<TipsTricks/>} />

          {/* 404 */}
          <Route path='*' element={
            <h1 style={{ color: "red", display: "flex", justifyContent: "center", fontSize: "40px" }}>
              Error 404 — page not found
            </h1>
          } />
        </Routes>

      </div>
    </div>
  )
}

export default App