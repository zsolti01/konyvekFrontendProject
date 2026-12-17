import KonyvCard from './KonyvCard'
import './Konyvek.css'
import { useState } from 'react'

export default function Konyvek() {
    const [konyv, setKonyv] = useState([])

    fetch('http://localhost:5000/Konyv')
    .then(resp => resp.json())
    .then(data => setKonyv(data))

  return (
    <div className='konyvek'>
        <h1>Könyvek</h1>
        <div className="konyvek-grid row gap-4">
            {konyv.map((item) => {
                return <KonyvCard nev={item.nev} kiadasEve={item.kiadasEve} ertekeles={item.ertekeles} kepneve={item.kepneve}/>
            })}
        </div>
    </div>
  )
}
