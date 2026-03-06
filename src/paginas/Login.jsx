import { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    
    const usuarioValido = usuarios.find(
      (usuario) => usuario.email === email && usuario.password === password
    );

    if (usuarioValido) {
      alert(`Bienvenido ${usuarioValido.nombre}\nAhora usa el menú para navegar`);
    } else {
      alert("Usuario o contraseña incorrecta");
    }

    
    setEmail("");
    setPassword("");
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <br /><br />

      <button onClick={handleLogin}>Iniciar sesión</button>
    </div>
  );
}

export default Login;