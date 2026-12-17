import { useState } from 'react'
import './App.css'
import Konyvek from './components/Konyvek'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Konyvek />}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
