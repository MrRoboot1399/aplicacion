import { useState } from "react";
import '../styles/contacto.css'
function Contact() {
  
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  
  const handleSubmit = () => {
    
    setNombre("");
    setEmail("");
    setMensaje("");
  };

  return (
    <div className={styles.contactoContainer}>
      <h1>Contacto</h1>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <br /><br />

      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <br /><br />

      <textarea
        placeholder="Mensaje"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        required
      />
      <br /><br />

      <button onClick={handleSubmit}>Enviar</button>
    </div>
  );
}

export default Contact;