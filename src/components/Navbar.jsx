import { Link } from "react-router-dom";
import './Navbar.css'

export default function Navbar() {
  return (
    <div className="navbar">
        <ul>
            <li><Link to="/">Könyvek</Link></li>
            <li><Link to="/ujkonyv">Új könyv</Link></li>
        </ul>
    </div>
  )
}
