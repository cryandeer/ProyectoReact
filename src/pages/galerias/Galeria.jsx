import styles from './Galeria.module.css';

const Galeria = () => {
  const fotos = [
    {
      url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
      titulo: "Desarrollo Web & Código",
      categoria: "Programación"
    },
    {
      url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
      titulo: "Trabajo en Equipo",
      categoria: "Colaboración"
    },
    {
      url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
      titulo: "Algoritmos y React",
      categoria: "Software"
    },
    {
      url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
      titulo: "Clases y Aprendizaje Tech",
      categoria: "Educación"
    },
    {
      url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80",
      titulo: "Estación de Trabajo",
      categoria: "Hardware & Dev"
    },
    {
      url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80",
      titulo: "Innovación Tecnológica",
      categoria: "Proyectos"
    }
  ];

  return (
    <div className="slide-up">
      <section className="card">
        <div className="card-header">
          <span className="card-tag">Fotografías</span>
          <h2>Galería Tecnológica</h2>
          <p className="card-description">
            Momentos, espacios de desarrollo y el ecosistema de la tecnología y programación.
          </p>
        </div>

        <div className={styles.galleryGrid}>
          {fotos.map((foto, index) => (
            <div key={index} className={styles.galleryItem}>
              <img src={foto.url} alt={foto.titulo} loading="lazy" />
              <div className={styles.overlay}>
                <span className={styles.category}>{foto.categoria}</span>
                <h4 className={styles.title}>{foto.titulo}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Galeria;