import { useEffect, useState } from "react";

function TablaUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    useEffect(() => {
    
    const datos = JSON.parse(localStorage.getItem("usuarios")) || [];
    setUsuarios(datos); 
  }, []); 

  return (
    <div>
      <h2>Usuarios Registrados</h2>

      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Contraseña</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario, index) => (
              <tr key={index}>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>{usuario.password}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default TablaUsuarios;