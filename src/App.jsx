import { useState } from 'react'
import './App.css'
import Konyvek from './components/Konyvek'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Konyvek />
    </>
  )
}

export default App
