import styles from './Hotel.module.css';

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className={styles.luxuryNavbar}>
      <div className={styles.navContainer}>
        {/* Logotipo */}
        <button className={styles.navBrand} onClick={() => setActiveTab('suites')}>
          <span className={styles.brandIcon}>💎</span>
          <div className={styles.brandText}>
            <span className={styles.brandTitle}>AURORA</span>
            <span className={styles.brandSub}>LUXURY RESORT & SPA</span>
          </div>
        </button>

        {/* Menú de Secciones */}
        <ul className={styles.navMenu}>
          <li>
            <button
              onClick={() => setActiveTab('suites')}
              className={`${styles.navBtn} ${activeTab === 'suites' ? styles.navBtnActive : ''}`}
            >
              <span>🏨</span> Habitaciones
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('experiencias')}
              className={`${styles.navBtn} ${activeTab === 'experiencias' ? styles.navBtnActive : ''}`}
            >
              <span>✨</span> Experiencias VIP
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('ubicacion')}
              className={`${styles.navBtn} ${activeTab === 'ubicacion' ? styles.navBtnActive : ''}`}
            >
              <span>📍</span> Ubicación
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('equipo')}
              className={`${styles.teamNavBtn} ${activeTab === 'equipo' ? styles.teamNavBtnActive : ''}`}
            >
              <span>👥</span> Equipo 3 & Hooks
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}