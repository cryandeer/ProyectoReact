import MenuModulos from './MenuModulos';

const DesarrolloSoftware = () => {
  const empleos = [
    {
      puesto: "Desarrollador Frontend",
      salario: "$600 - $1,500+",
      desc: "Creación de interfaces interactivas para páginas y aplicaciones web con React, HTML, CSS y JavaScript.",
      icono: "🎨"
    },
    {
      puesto: "Desarrollador Backend",
      salario: "$700 - $1,800+",
      desc: "Construcción de servidores, APIs y gestión de bases de datos como SQL y PostgreSQL.",
      icono: "⚙️"
    },
    {
      puesto: "Desarrollador Full Stack",
      salario: "$900 - $2,200+",
      desc: "Dominio completo tanto de la interfaz de usuario como de la lógica de servidor y datos.",
      icono: "🚀"
    },
    {
      puesto: "Técnico de Soporte & Redes",
      salario: "$450 - $800",
      desc: "Mantenimiento preventivo de equipos, cableado estructurado y asistencia técnica institucional.",
      icono: "🛠️"
    }
  ];

  return (
    <div className="tab-content slide-up">
      {/* Información del Área */}
      <section className="card">
        <div className="card-header">
          <span className="card-tag">Especialidad Técnica</span>
          <h2>¿Por qué estudiar Desarrollo de Software?</h2>
          <p className="card-description">
            El área de Desarrollo de Software del Instituto Nacional de Jucuapa te prepara con las habilidades más demandadas en la industria tecnológica global. Aprenderás lógica, diseño web, desarrollo de software moderno y bases de datos.
          </p>
        </div>

        <div className="software-stats">
          <div className="stat-card">
            <span className="stat-num">100%</span>
            <span className="stat-label">Práctico y aplicado</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">Alta</span>
            <span className="stat-label">Demanda laboral</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">Remoto</span>
            <span className="stat-label">Opciones de teletrabajo</span>
          </div>
        </div>
      </section>

      {/* Módulos Académicos */}
      <MenuModulos />

      {/* Oportunidades de Empleo */}
      <section className="card">
        <div className="card-header">
          <span className="card-tag card-tag-accent">Salidas Laborales</span>
          <h2>Empleos y Oportunidades en El Salvador</h2>
          <p className="card-description">
            Al graduarte podrás trabajar en empresas nacionales, internacionales o de forma freelance:
          </p>
        </div>

        <div className="jobs-grid">
          {empleos.map((emp, index) => (
            <div key={index} className="job-card">
              <div className="job-header">
                <span className="job-icon">{emp.icono}</span>
                <div>
                  <h3 className="job-title">{emp.puesto}</h3>
                  <span className="job-salary">{emp.salario} est.</span>
                </div>
              </div>
              <p className="job-desc">{emp.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DesarrolloSoftware;