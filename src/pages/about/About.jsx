import MenuModulos from '../../components/MenuModulos';
import styles from './About.module.css';

const About = () => {
  const empleos = [
    {
      puesto: "Desarrollador Frontend",
      salario: "$600 - $1,500+",
      desc: "Creación de interfaces web interactivas con React, JavaScript y diseño responsivo.",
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
      desc: "Dominio integral tanto de la interfaz de usuario como de la arquitectura del servidor.",
      icono: "🚀"
    },
    {
      puesto: "Técnico de Soporte & Redes",
      salario: "$450 - $800",
      desc: "Mantenimiento preventivo de computadoras, redes institucionales y soporte a usuarios.",
      icono: "🛠️"
    }
  ];

  return (
    <div className="slide-up">
      <section className="card">
        <div className="card-header">
          <span className="card-tag">Especialidad Técnica</span>
          <h2>¿Por qué estudiar Desarrollo de Software?</h2>
          <p className="card-description">
            El área de Desarrollo de Software del Instituto Nacional de Jucuapa te prepara con las habilidades más demandadas en el mundo tecnológico.
          </p>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statNum}>100%</span>
            <span className={styles.statLabel}>Práctico y aplicado</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNum}>Alta</span>
            <span className={styles.statLabel}>Demanda laboral</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNum}>Remoto</span>
            <span className={styles.statLabel}>Opciones de teletrabajo</span>
          </div>
        </div>
      </section>

      {/* Módulos de estudio */}
      <MenuModulos />

      {/* Empleos */}
      <section className="card">
        <div className="card-header">
          <span className="card-tag card-tag-accent">Salidas Laborales</span>
          <h2>Empleos y Oportunidades</h2>
          <p className="card-description">
            Puestos a los que puedes aplicar como técnico o bachiller en software:
          </p>
        </div>

        <div className={styles.jobsGrid}>
          {empleos.map((emp, index) => (
            <div key={index} className={styles.jobCard}>
              <div className={styles.jobHeader}>
                <span className={styles.jobIcon}>{emp.icono}</span>
                <div>
                  <h3 className={styles.jobTitle}>{emp.puesto}</h3>
                  <span className={styles.jobSalary}>{emp.salario} est.</span>
                </div>
              </div>
              <p className={styles.jobDesc}>{emp.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;