// src/pages/Home.jsx
import CardCV from "../components/CardCv";
import Timeline from "../components/Timeline";
import SkillBar from "../components/SkillBar";
import CertificationCard from "../components/CertificationCard";
import { useEffect } from "react";
import '../home.css';

export default function Home() {
  const experiencias = [
    {
      range: "2023 - Presente",
      role: "Ingeniera de Sistemas",
      company: "Universidad Privada del Valle",
      points: [
        "Enfoque en desarrollo de spftware, bases de datos y arquitectura de sistemas",
        "Participación en pryectos de programacipon y aplicaciones web",
      ],
    },
    {
      range: "2024 - Presente",
      role: "Derecho y Ciencias Políticas",
      company: "USFX",
      points: [
        "Interés en derecho penal, prevención del crimen y justicia social",
        "Experiencia en asistencia jurídica y manejo básico de SIREJ",
      ],
    },
    {
      range: "2023 - 4 meses cursados",
      role: "Marketing",
      company: "TECBA",
      points: [
        "Formación básica en estrategias de comunicación y gestión de marca",
      ],
    },
    {
      range: "2011 - 2022",
      role: "Bachiller en Humanidades",
      company: "Unidad Educativa Simón Rodríguez Carreño",
      points: [
        "Formación integral en humanidades con efoque en el área de ciencias biológicas",
      ],
    },
  ];

  const idiomas = [
    { title: "Español", subtitle: "Nativo" },
    { title: "Inglés", subtitle: "Avanzado" },
    { title: "Quechua", subtitle: "Básico" }
  ];

  const habilidades = [
    { name: "React", level: 20 },
    { name: "Laravel", level: 75 },
    { name: "SQL / Bases de datos", level: 70 },
  ];

  // Ejemplos de certificaciones (modifica con tus datos reales)
  const certificaciones = [
    {
      title: "CNNA red",
      issuer: "Cisco",
      date: "Julio 2025",
    },
    {
      title: "Intrpducción a Adobe Photoshop CC2020",
      issuer: "Crehana",
      date: "Noviembre 2021",
    },
    {
      title: "Inglés Avanzado",
      issuer: "CBA",
      date: "Noviembre 2021",
      image: "", // si no tienes imagen, deja vacío
      link: ""
    }
  ];

  useEffect(() => {
    // smooth links
    const links = document.querySelectorAll(".nav-list a");
    links.forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // reveal on scroll
    const revealEls = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(el => observer.observe(el));

    return () => {
      revealEls.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Natalia.dev</div>
        <ul className="nav-list">
          <li><a href="#perfil">Perfil</a></li>
          <li><a href="#experiencia">Experiencia</a></li>
          <li><a href="#idiomas">Idiomas</a></li>
          <li><a href="#habilidades">Habilidades</a></li>
          <li><a href="#certificaciones">Certificaciones</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>

      {/* Perfil Hero */}
      <section className="perfil-hero" id="perfil">
        <div className="perfil-content">
          <img src="./assets/me.jpg" alt="Natalia Romero" className="foto-perfil" />
          <h1 className="titulo-principal">Hola, soy <span>Natalia Romero</span></h1>
          <h3 className="subtitulo">Ingeniera de Sistemas | Marketing | Derecho</h3>
          <p>Estudiante de Derecho con interés en el área penal y la construcción de marcos legales orientados a la prevención del crimen y la justicia social. Paralelamente, estudio ingeniería de sistemas, con experiencia en proyectos de e-commerce, gestión de inventarios y aplicaciones web utilizando LARAVEL, React y bases de datos SQL. Combino la rigurosidad del análisis jurídico con la capacidad de aplicar soluciones tecnológicas innovadoras, manteniendo un enfoque en la organización, la investigación y el trabajo en equipo.</p>
          <a href="#contacto" className="boton-primario">Contáctame</a>
        </div>
      </section>

      {/* Timeline (Experiencia) */}
      <section id="experiencia" className="section fade-in">
        <h2>Experiencia</h2>
        <Timeline items={experiencias} />
      </section>

      {/* Idiomas */}
      <section id="idiomas" className="section fade-in">
        <h2>Idiomas</h2>
        <div className="cards-grid">
          {idiomas.map((idioma, i) => <CardCV key={i} {...idioma} />)}
        </div>
      </section>

      {/* Habilidades */}
      <section id="habilidades" className="section fade-in">
        <h2>Habilidades</h2>
        <div className="skills-grid">
          {habilidades.map((s, i) => <SkillBar key={i} name={s.name} level={s.level} />)}
        </div>
      </section>

      {/* Certificaciones */}
      <section id="certificaciones" className="section fade-in">
        <h2>Certificaciones & Cursos</h2>
        <div className="cert-grid">
          {certificaciones.map((c, i) => (
            <CertificationCard
              key={i}
              title={c.title}
              issuer={c.issuer}
              date={c.date}
              image={c.image}
              link={c.link}
            />
          ))}
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="section contacto fade-in">
        <h2>Contacto</h2>
        <form className="formulario-contacto">
          <input type="text" placeholder="Tu nombre" required />
          <input type="email" placeholder="Tu correo" required />
          <textarea rows="5" placeholder="Tu mensaje" required></textarea>
          <button type="submit" className="boton-primario">Enviar mensaje</button>
        </form>
      </section>

      <footer className="footer">
        <p>© 2025 Natalia Romero | Todos los derechos reservados</p>
      </footer>
    </div>
  );
}








