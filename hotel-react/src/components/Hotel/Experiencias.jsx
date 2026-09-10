import { useState } from 'react';
import ToastNotification from './ToastNotification';
import styles from './Hotel.module.css';

export default function Experiencias() {
  const [toast, setToast] = useState(null);

  const servicios = [
    {
      id: 1,
      titulo: "Cena Gourmet frente al Océano",
      desc: "Menú degustación de 5 tiempos preparado por chefs internacionales con maridaje de vinos de autor y velas a la orilla del mar.",
      precio: "$95 USD",
      duracion: "2.5 Horas",
      incluye: "Maridaje VIP • Postres de Autor • Mesa Privada",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      titulo: "Spa Termal & Jacuzzi Exclusivo",
      desc: "Sesiones de masajes descontracturantes, aromaterapia botánica salvadoreña y circuitos de hidroterapia con esencias naturales.",
      precio: "$65 USD",
      duracion: "1.5 Horas",
      incluye: "Masaje Sueco • Sauna Seco • Infusiones Orgánicas",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      titulo: "Paseo Privado en Yate al Atardecer",
      desc: "Navegación exclusiva por la costa del Pacífico de El Salvador. Incluye capitán privado, snacks gourmet y brindis con champán.",
      precio: "$180 USD",
      duracion: "3.5 Horas",
      incluye: "Capitán • Barra Libre • Snorkel guiado",
      img: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&auto=format&fit=crop&q=80"
    }
  ];

  const handleBookExperience = (exp) => {
    setToast({
      title: '✨ Experiencia Reservada',
      message: `Has solicitado la experiencia "${exp.titulo}". Nuestro concierge te contactará para coordinar tu horario preferido.`,
      type: 'gold',
      icon: '🍸'
    });
  };

  return (
    <div className="fade-in">
      <ToastNotification toast={toast} onClose={() => setToast(null)} />

      <section className={styles.heroSection}>
        <div className={styles.resortBadge}>✨ EXPERIENCIAS DE 5 ESTRELLAS</div>
        <h1 className={styles.heroTitle}>Servicios VIP & Bienestar</h1>
        <p className={styles.heroSubtitle}>
          Más que una estancia, momentos memorables diseñados exclusivamente para tu confort y descanso.
        </p>
      </section>

      <div className={styles.expGrid}>
        {servicios.map((srv) => (
          <div key={srv.id} className={styles.expCard}>
            <div style={{ position: 'relative' }}>
              <img src={srv.img} alt={srv.titulo} className={styles.expImage} loading="lazy" />
              <div className={styles.expPriceTag}>
                <span>{srv.precio}</span>
                <small>/ persona</small>
              </div>
            </div>

            <div className={styles.expBody}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <span className={styles.expDuration}>⏱️ {srv.duracion}</span>
                <span className={styles.expRating}>⭐⭐⭐⭐⭐ 5.0</span>
              </div>

              <h3 style={{ color: '#ffffff', fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '700' }}>
                {srv.titulo}
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '0.85rem' }}>
                {srv.desc}
              </p>

              <div className={styles.expIncludesBox}>
                <span>Incluye: {srv.incluye}</span>
              </div>

              <button
                type="button"
                className="btn btn-gold"
                style={{ width: '100%', marginTop: '1rem' }}
                onClick={() => handleBookExperience(srv)}
              >
                Solicitar con Concierge 🛎️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
