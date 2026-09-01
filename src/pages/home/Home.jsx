import { Link } from 'react-router-dom';
import Contador from '../../components/contador';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className="slide-up">
      {/* Banner Principal Centrado */}
      <section className={`card ${styles.heroCard}`}>
        <div className="badge-pill">🎓 Instituto Nacional de Jucuapa</div>
        <h1 className={styles.heroTitle}>Bienvenidos a la Plataforma INJU</h1>
        <p className={styles.heroDesc}>
          Formando a los futuros líderes y profesionales tecnológicos en El Salvador. 
          Explora nuestros módulos, conoce el área de Desarrollo de Software, nuestra galería y ubicación.
        </p>
        
        <div className={styles.heroActions}>
          <Link to="/about" className="btn btn-primary">
            Ver Carrera de Software 🚀
          </Link>
          <Link to="/galerias" className="btn btn-secondary">
            Ver Galería 📸
          </Link>
        </div>
      </section>

      {/* Contador Interactivo */}
      <Contador initCounter={0} />
    </div>
  );
};

export default Home;