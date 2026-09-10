import { useState } from 'react';
import styles from './Hotel.module.css';

export default function FloatingConcierge({ onTriggerToast }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleQuickAction = (actionName) => {
    if (onTriggerToast) {
      onTriggerToast({
        title: '🛎️ Concierge Notificado',
        message: `Has solicitado: "${actionName}". Un agente te asistirá en breve.`,
        type: 'gold',
        icon: '🛎️'
      });
    }
    setIsOpen(false);
  };

  return (
    <div className={styles.conciergeContainer}>
      {/* Ventana de Concierge */}
      {isOpen && (
        <div className={styles.conciergeCard}>
          <div className={styles.conciergeHeader}>
            <div className={styles.conciergeBadge}>💎 ASISTENCIA VIP 24/7</div>
            <button className={styles.conciergeCloseBtn} onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <h4 className={styles.conciergeTitle}>Aurora Concierge Service</h4>
          <p className={styles.conciergeSubtitle}>
            ¿En qué podemos asistirte hoy? Atención personalizada exclusiva para huéspedes.
          </p>

          <div className={styles.conciergeActions}>
            <a
              href="https://wa.me/50326005893?text=Hola,%20estoy%20en%20Aurora%20Resort%20y%20deseo%20asistencia"
              target="_blank"
              rel="noreferrer"
              className={styles.whatsappBtn}
            >
              <span>💬</span> Chat Directo por WhatsApp
            </a>

            <a href="tel:+50326005893" className={styles.callBtn}>
              <span>📞</span> Llamar a Recepción (+503 2600-5893)
            </a>

            <div className={styles.quickServicesTitle}>Servicios Rápidos:</div>
            <div className={styles.quickServicesGrid}>
              <button 
                type="button"
                className={styles.quickServiceBtn}
                onClick={() => handleQuickAction('Traslado Aeropuerto privado')}
              >
                🚗 Traslado Aeropuerto
              </button>
              <button 
                type="button"
                className={styles.quickServiceBtn}
                onClick={() => handleQuickAction('Servicio a la Habitación / Menú Gourmet')}
              >
                🍽️ Room Service 24/7
              </button>
              <button 
                type="button"
                className={styles.quickServiceBtn}
                onClick={() => handleQuickAction('Reserva Prioritaria de Spa y Masajes')}
              >
                💆 Masaje & Spa
              </button>
              <button 
                type="button"
                className={styles.quickServiceBtn}
                onClick={() => handleQuickAction('Check-in express y bienvenida')}
              >
                ✨ Check-in Express
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botón Flotante Redondo */}
      <button
        className={styles.floatingTriggerBtn}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir Concierge 24/7"
        title="Atención al huésped 24/7"
      >
        <span className={styles.floatingBtnIcon}>{isOpen ? '✕' : '🛎️'}</span>
        {!isOpen && <span className={styles.floatingBadgeText}>Concierge 24/7</span>}
      </button>
    </div>
  );
}
