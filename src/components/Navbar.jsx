import { NavLink, Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoBadge}>INJU</span>
          <span className={styles.logoText}>Tech Portal</span>
        </Link>

        <ul className={styles.menu}>
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span>🏠</span> Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span>💻</span> Desarrollo de Software
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/galerias" 
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span>🖼️</span> Galería
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/ubicacion" 
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span>📍</span> Ubicación
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;