import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
        <ul>
            <li><Link to="/">Könyvek</Link></li>
            <li><Link to="/ujkonyv">Uj könyv</Link></li>
        </ul>
    </div>
  )
}
