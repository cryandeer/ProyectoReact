const Ubicacion = () => {
  return (
    <div className="tab-content slide-up">
      <section className="card">
        <div className="card-header">
          <span className="card-tag card-tag-accent">Localización</span>
          <h2>Nuestra Ubicación</h2>
          <p className="card-description">
            Visítanos en nuestras instalaciones educativas en el oriente de El Salvador.
          </p>
        </div>

        <div className="location-info-grid">
          <div className="location-item">
            <span className="location-icon">🏛️</span>
            <div>
              <strong>Institución:</strong>
              <p>Instituto Nacional de Jucuapa (INJU)</p>
            </div>
          </div>
          <div className="location-item">
            <span className="location-icon">📍</span>
            <div>
              <strong>Dirección:</strong>
              <p>Jucuapa, Usulután, El Salvador</p>
            </div>
          </div>
          <div className="location-item">
            <span className="location-icon">⏰</span>
            <div>
              <strong>Horarios:</strong>
              <p>Lunes a Viernes: 7:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>

        {/* Mapa interactivo de Google Maps */}
        <div className="map-container">
          <iframe
            title="Ubicacion INJU"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3881.0776717559196!2d-88.38450122485542!3d13.518654102604084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f7b2aa1e3fbfca7%3A0x6b29f7981504ee83!2sInstituto%20Nacional%20de%20Jucuapa!5e0!3m2!1ses-419!2ssv!4v1700000000000!5m2!1ses-419!2ssv"
            width="100%"
            height="380"
            style={{ border: 0, borderRadius: '12px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Ubicacion;