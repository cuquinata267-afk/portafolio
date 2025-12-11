import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [status, setStatus] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setStatus("Mensaje enviado (simulado) ✅");
    setForm({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <div className="container">
      <h2>Contáctame</h2>
      <form onSubmit={handleSubmit}>
        <input name="nombre" placeholder="Tu nombre" value={form.nombre} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Tu email" value={form.email} onChange={handleChange} required />
        <textarea name="mensaje" placeholder="Escribe tu mensaje" value={form.mensaje} onChange={handleChange} required />
        <button type="submit">Enviar</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}
