import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      <h1>MI aplicacion</h1>

      <nav>
        <ul className='naveg'>
          <li>
            <Link to="/log">Login</Link>
          </li>

          <li>
            <Link to="/reg">Register</Link>
          </li>

          <li>
            <Link to="/tab">Tabla Usuarios</Link>
          </li>

          
        </ul>
      </nav>

    </div>
  )
}

export default Navbar