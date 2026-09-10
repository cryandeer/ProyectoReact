import styles from './Hotel.module.css';

export default function Ubicacion() {
  return (
    <div className="fade-in">
      <section className={styles.heroSection}>
        <div className={styles.resortBadge}>📍 EL SALVADOR</div>
        <h1 className={styles.heroTitle}>Nuestra Ubicación Exclusiva</h1>
        <p className={styles.heroSubtitle}>
          Ubicados en las costas y montañas más privilegiadas del oriente de El Salvador.
        </p>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
        <div style={{ background: 'rgba(23, 32, 51, 0.65)', border: '1px solid var(--border-subtle)', borderRadius: '20px', padding: '2rem' }}>
          <h3 style={{ color: '#fff', marginBottom: '1rem', fontSize: '1.3rem' }}>Detalles de Contacto</h3>
          <p style={{ color: '#94a3b8', marginBottom: '0.75rem' }}>📍 <strong>Dirección:</strong> Complejo Turístico Aurora, Costa del Sol & Jucuapa, Usulután.</p>
          <p style={{ color: '#94a3b8', marginBottom: '0.75rem' }}>📞 <strong>Recepción 24/7:</strong> +503 2600-5893</p>
          <p style={{ color: '#94a3b8', marginBottom: '0.75rem' }}>🚗 <strong>Transporte:</strong> Servicio de traslado privado desde el Aeropuerto Internacional (AILPS).</p>
        </div>

        <div className={styles.mapFrame}>
          <iframe
            title="Mapa Hotel"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3881.0776717559196!2d-88.38450122485542!3d13.518654102604084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f7b2aa1e3fbfca7%3A0x6b29f7981504ee83!2sInstituto%20Nacional%20de%20Jucuapa!5e0!3m2!1ses-419!2ssv!4v1700000000000!5m2!1ses-419!2ssv"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}