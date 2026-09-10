import styles from './Hotel.module.css';

export default function Footer() {
  return (
    <footer className={styles.luxuryFooter}>
      <div className={styles.footerTop}>
        {/* Columna 1: Marca e Información */}
        <div className={styles.footerCol}>
          <div className={styles.footerBrand}>
            <span style={{ fontSize: '1.5rem' }}>💎</span>
            <div>
              <h3 className={styles.footerBrandTitle}>AURORA RESORT</h3>
              <p className={styles.footerBrandSub}>Experiencias Exclusivas de Hospedaje</p>
            </div>
          </div>
          <p className={styles.footerDesc}>
            El resort de lujo más exclusivo de El Salvador. Vistas panorámicas al mar, villas privadas y suites ejecutivas con atención personalizada 24/7.
          </p>
          <div className={styles.ratingBadge}>
            ⭐⭐⭐⭐⭐ <span>Calificación 4.9/5 Luxury Standard</span>
          </div>
        </div>

        {/* Columna 2: Amenidades de Lujo */}
        <div className={styles.footerCol}>
          <h4 className={styles.footerHeading}>Amenidades Exclusivas</h4>
          <ul className={styles.footerList}>
            <li>✨ Spa & Jacuzzi Privado</li>
            <li>🌊 Playa & Vistas Panorámicas</li>
            <li>🍸 Bar & Room Service 24/7</li>
            <li>📶 WiFi 6 de Alta Velocidad</li>
            <li>🏊 Piscinas Climatizadas</li>
          </ul>
        </div>

        {/* Columna 3: Ubicación y Contacto */}
        <div className={styles.footerCol}>
          <h4 className={styles.footerHeading}>Ubicación & Concierge</h4>
          <p className={styles.footerContactItem}>
            📍 <strong>Ubicación:</strong> Costa del Sol & Jucuapa, Usulután, El Salvador.
          </p>
          <p className={styles.footerContactItem}>
            📞 <strong>Concierge 24/7:</strong> +503 2600-LUXE (5893)
          </p>
          <p className={styles.footerContactItem}>
            ✉️ <strong>Reservas:</strong> reservas@aurora-resort.sv
          </p>
        </div>

        {/* Columna 4: Créditos Académicos */}
        <div className={styles.footerCol}>
          <h4 className={styles.footerHeading}>Proyecto Académico</h4>
          <div className={styles.academicCard}>
            <span className={styles.academicBadge}>EQUIPO 3</span>
            <p><strong>Integrantes:</strong></p>
            <p>• Anderson</p>
            <p>• Xiomara Pineda</p>
            <p style={{ marginTop: '0.4rem', color: '#94a3b8', fontSize: '0.8rem' }}>
              Instituto Nacional de Jucuapa (INJU) — Módulo React Hooks 2026
            </p>
            <button
              onClick={() => {
                localStorage.removeItem('aurora_hotel_suites_2026');
                window.location.reload();
              }}
              className={styles.academicResetBtn}
              title="Restablece las habitaciones a su stock inicial para la exposición"
            >
              🔄 Reiniciar Estado Demo
            </button>
          </div>
        </div>
      </div>

      {/* Barra Inferior de Copyright */}
      <div className={styles.footerBottom}>
        <p>© 2026 Aurora Resort & Luxury Suites. Desarrollado con React 19 + Vite.</p>
        <div className={styles.hooksActivePill}>
          ⚡ 5 React Hooks Nativos Integrados
        </div>
      </div>
    </footer>
  );
}