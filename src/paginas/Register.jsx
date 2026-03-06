import { useState } from "react";

function Register() {

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const guardarUsuario = () => {
    const usuario = {
      nombre,
      email,
      password
    };

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.push(usuario);

    
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Usuario registrado");

   
    setNombre("");
    setEmail("");
    setPassword("");
  };

  return (
    <div>
      <h1>Registro</h1>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      {}
      <button onClick={guardarUsuario}>Registrar</button>
    </div>
  );
}

export default Register;