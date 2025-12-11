import { useState } from "react";

export default function Admin() {
  const [mensajes] = useState([
    { id: 1, nombre: "Juan", email: "juan@mail.com", mensaje: "Hola Natalia" },
    { id: 2, nombre: "Ana", email: "ana@mail.com", mensaje: "Excelente portafolio" }
  ]);

  return (
    <div className="container">
      <h2>Mensajes recibidos 📩</h2>
      {mensajes.map(m => (
        <div key={m.id} className="card">
          <p><b>{m.nombre}</b> ({m.email})</p>
          <p>{m.mensaje}</p>
        </div>
      ))}
    </div>
  );
}
