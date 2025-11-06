import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './Nav.jsx'
import Quiz from './Quiz.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Nav />}/>
      <Route path='/quiz' element={<Quiz />}/>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
