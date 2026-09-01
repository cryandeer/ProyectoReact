import { useRoomAvailability } from '../../hooks/useRoomAvailability';
import styles from './Hotel.module.css';

export default function RoomCard({ room, onToggleFavorito, onOpenBooking }) {
  // Hook aplicado: useRoomAvailability con useDebugValue
  const { stock, isAvailable } = useRoomAvailability(room.stock);

  return (
    <article className={styles.roomCard}>
      <div className={styles.roomImageContainer}>
        <img src={room.imagen} alt={room.nombre} className={styles.roomImage} loading="lazy" />
        
        {/* Rating Flotante */}
        <div className={styles.ratingTag}>
          <span>★</span> {room.rating}
        </div>

        {/* Precio Flotante de Lujo */}
        <div className={styles.priceFloatingTag}>
          <span className={styles.priceAmount}>${room.precio}</span>
          <span className={styles.pricePeriod}>/ noche</span>
        </div>

        {/* Botón Favorito con useOptimistic */}
        <button 
          className={styles.heartButton}
          onClick={() => onToggleFavorito(room.id)}
          title="Guardar en Favoritos (useOptimistic)"
        >
          {room.favorito ? "❤️" : "🤍"}
        </button>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.roomTitle}>{room.nombre}</h3>
        
        <div className={styles.roomMeta}>
          <span>📍 {room.ubicacion}</span>
          <span>👥 {room.capacidad}</span>
        </div>

        <div className={styles.amenitiesContainer}>
          {room.servicios.map((s, idx) => (
            <span key={idx} className={styles.amenityPill}>{s}</span>
          ))}
        </div>

        <div className={styles.cardBottom}>
          <div className={styles.stockIndicator} style={{ color: isAvailable ? '#34d399' : '#f87171' }}>
            <span>{isAvailable ? "●" : "✕"}</span>
            <span>
              {room.reservada 
                ? "Reservada por ti" 
                : (isAvailable ? `${stock} disponibles` : "Sin disponibilidad")}
            </span>
          </div>

          <button
            className="btn btn-gold"
            disabled={!isAvailable || room.reservada}
            onClick={() => onOpenBooking(room)}
          >
            {room.reservada ? "Reservada ✨" : (isAvailable ? "Reservar Suite 🛎️" : "Agotada")}
          </button>
        </div>
      </div>
    </article>
  );
}