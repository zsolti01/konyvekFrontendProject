import { useState } from 'react'
import './App.css'
import Konyvek from './components/Konyvek'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import UjKonyv from './components/UjKonyv'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Konyvek />}></Route>
        <Route path='/ujkonyv' element={<UjKonyv />}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
