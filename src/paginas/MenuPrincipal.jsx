import { Link } from "react-router-dom"
function MenuPrincipal() {
  return (
    
    <div>
        <h2>Menu Principal</h2>
        <p> Bienvenido al menu principal de la App</p>
        <nav>
            <ul>
                <li>
                    <Link to="/reg">Registrar Usuario</Link>
                </li>
                <li>
                    <Link to="/tab">Ver Tabla de Usuarios</Link>
                </li>
                <li>
                    <Link to="/cont">Contacto</Link>
                </li>
                <li>
                    <Link to="/log">Cerrar Sesión</Link>
                </li>
            </ul>
        </nav>
    </div>
    );
    }

    export default MenuPrincipal;