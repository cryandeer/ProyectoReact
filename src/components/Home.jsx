import Contador from './contador';

const Home = ({ setSeccionActiva }) => {
  return (
    <div className="tab-content slide-up">
      {/* Banner Principal */}
      <section className="card hero-card">
        <div className="badge-pill">🎓 Instituto Nacional de Jucuapa</div>
        <h1 className="hero-title">Bienvenidos a la Plataforma INJU</h1>
        <p className="card-description hero-desc">
          Formando a los futuros líderes y profesionales tecnológicos en El Salvador. 
          Explora nuestros módulos, conoce el área de Desarrollo de Software, nuestra galería y ubicación.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => setSeccionActiva('software')}>
            Ver Carrera de Software 🚀
          </button>
          <button className="btn btn-secondary" onClick={() => setSeccionActiva('galeria')}>
            Ver Galería 📸
          </button>
        </div>
      </section>

      {/* Componente Contador interactivo que ya tenías */}
      <Contador initCounter={0} />
    </div>
  );
};

export default Home;