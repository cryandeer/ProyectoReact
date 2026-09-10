import { useState, useEffect, useTransition, useOptimistic, useDeferredValue } from 'react';
import { INITIAL_ROOMS } from '../../data/roomsData';
import SearchFilter from './SearchFilter';
import RoomCard from './RoomCard';
import BookingModal from './BookingModal';
import ToastNotification from './ToastNotification';
import styles from './Hotel.module.css';

const LOCAL_STORAGE_KEY = 'aurora_hotel_suites_2026';

export default function HotelSystem() {
  // Cargar habitaciones de localStorage o fallback a INITIAL_ROOMS
  const [rooms, setRooms] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignorar error de parsing
    }
    return INITIAL_ROOMS;
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [soloFavoritos, setSoloFavoritos] = useState(false);
  const [ordenamiento, setOrdenamiento] = useState("destacadas");
  const [modalRoom, setModalRoom] = useState(null);
  const [toast, setToast] = useState(null);

  // Guardar en localStorage cada vez que cambian las habitaciones
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(rooms));
    } catch {
      // Manejar quota excedida o private mode
    }
  }, [rooms]);

  // Helper para mostrar notificaciones con auto-cierre
  const showToast = (toastData) => {
    setToast(toastData);
    setTimeout(() => {
      setToast((current) => (current === toastData ? null : current));
    }, 4500);
  };

  // 1️⃣ Hook: useTransition (Tema de Anderson)
  const [isPendingTransition, startTransition] = useTransition();

  // 2️⃣ Hook: useDeferredValue (Tema de Anderson)
  const deferredSearchTerm = useDeferredValue(searchTerm);

  // 4️⃣ Hook: useOptimistic (Tema de Xiomara Pineda)
  const [optimisticRooms, setOptimisticRooms] = useOptimistic(
    rooms,
    (currentRooms, action) => {
      if (action.type === 'FAVORITE') {
        return currentRooms.map((r) => 
          r.id === action.roomId ? { ...r, favorito: !r.favorito } : r
        );
      }
      if (action.type === 'RESERVE') {
        return currentRooms.map((r) =>
          r.id === action.roomId ? { ...r, reservada: true, stock: Math.max(0, r.stock - 1) } : r
        );
      }
      return currentRooms;
    }
  );

  const handleCategoryChange = (nuevaCategoria) => {
    startTransition(() => {
      setCategoria(nuevaCategoria);
    });
  };

  const handleToggleFavorito = (roomId) => {
    const roomActual = rooms.find((r) => r.id === roomId);
    const nuevoEstado = !roomActual?.favorito;

    startTransition(async () => {
      setOptimisticRooms({ type: 'FAVORITE', roomId });
      
      showToast({
        title: nuevoEstado ? '❤️ Añadido a Favoritos' : '🤍 Eliminado de Favoritos',
        message: `${roomActual?.nombre} ${nuevoEstado ? 'se guardó en tu lista personalizada.' : 'se retiró de tus favoritos.'}`,
        type: nuevoEstado ? 'gold' : 'emerald',
        icon: nuevoEstado ? '❤️' : '🤍'
      });

      // Simulación de sincronización
      await new Promise((res) => setTimeout(res, 350));
      setRooms((prev) =>
        prev.map((r) => (r.id === roomId ? { ...r, favorito: !r.favorito } : r))
      );
    });
  };

  const handleConfirmReservation = (roomId, bookingDetails) => {
    startTransition(async () => {
      setOptimisticRooms({ type: 'RESERVE', roomId });
      setRooms((prev) =>
        prev.map((r) =>
          r.id === roomId ? { ...r, reservada: true, stock: Math.max(0, r.stock - 1) } : r
        )
      );

      showToast({
        title: '🛎️ ¡Reserva Confirmada!',
        message: `Voucher: ${bookingDetails.voucherId} emitido para ${bookingDetails.cliente}. Total: $${bookingDetails.total} USD.`,
        type: 'gold',
        icon: '🎉'
      });
    });
  };

  // Restablecer demo a los valores de fábrica
  const handleResetDemo = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setRooms(INITIAL_ROOMS);
    setSearchTerm("");
    setCategoria("Todas");
    setSoloFavoritos(false);
    setOrdenamiento("destacadas");
    showToast({
      title: '🔄 Datos Restablecidos',
      message: 'El catálogo y las disponibilidades han vuelto a su estado original para la exposición.',
      type: 'emerald',
      icon: '🔄'
    });
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setCategoria("Todas");
    setSoloFavoritos(false);
    setOrdenamiento("destacadas");
  };

  // Filtrado y búsqueda con useDeferredValue
  let processedRooms = optimisticRooms.filter((room) => {
    const matchCat = categoria === "Todas" || room.tipo === categoria;
    const searchLower = deferredSearchTerm.toLowerCase();
    const matchSearch =
      room.nombre.toLowerCase().includes(searchLower) ||
      room.ubicacion.toLowerCase().includes(searchLower) ||
      room.servicios.some((s) => s.toLowerCase().includes(searchLower));
    const matchFav = !soloFavoritos || room.favorito;
    return matchCat && matchSearch && matchFav;
  });

  // Ordenamiento dinámico
  processedRooms.sort((a, b) => {
    if (ordenamiento === "precio-asc") return a.precio - b.precio;
    if (ordenamiento === "precio-desc") return b.precio - a.precio;
    if (ordenamiento === "rating-desc") return b.rating - a.rating;
    return a.id - b.id;
  });

  const favoritosCount = optimisticRooms.filter((r) => r.favorito).length;

  return (
    <div className="fade-in">
      {/* Toast Notification flotante */}
      <ToastNotification toast={toast} onClose={() => setToast(null)} />

      {/* Hero Banner de Lujo (Puro Hotel) */}
      <header className={styles.heroSection}>
        <div className={styles.resortBadge}>
          <span>✨</span> AURORA RESORT & LUXURY SUITES
        </div>
        <h1 className={styles.heroTitle}>
          Experiencias de Hospedaje Inolvidables
        </h1>
        <p className={styles.heroSubtitle}>
          Descubre el paraíso del descanso en El Salvador. Habitaciones exclusivas, vistas panorámicas y confirmación instantánea en tiempo real.
        </p>

        <div className={styles.resortStatsBar}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>⭐ 4.9 / 5</span>
            <span className={styles.statLabel}>Calificación Luxury</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>🛎️ 24/7</span>
            <span className={styles.statLabel}>Concierge & Room Service</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>💎 100%</span>
            <span className={styles.statLabel}>Garantía de Confort</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>❤️ {favoritosCount}</span>
            <span className={styles.statLabel}>Suites Favoritas</span>
          </div>
        </div>
      </header>

      {/* Buscador Luxury con Filtro de Favoritos y Ordenamiento */}
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categoriaActiva={categoria}
        setCategoriaActiva={handleCategoryChange}
        isPendingTransition={isPendingTransition}
        soloFavoritos={soloFavoritos}
        setSoloFavoritos={setSoloFavoritos}
        favoritosCount={favoritosCount}
        ordenamiento={ordenamiento}
        setOrdenamiento={setOrdenamiento}
        onClearFilters={handleClearFilters}
      />

      {/* Barra de utilidades y estado */}
      <div className={styles.catalogStatusBar}>
        <span>
          Mostrando <strong>{processedRooms.length}</strong> {processedRooms.length === 1 ? 'habitación' : 'habitaciones disponibles'}
          {soloFavoritos ? ' (Filtrado por Favoritos)' : ''}
        </span>
        <button 
          onClick={handleResetDemo} 
          className={styles.resetDemoBtn}
          title="Restablece las habitaciones reservadas al estado inicial"
        >
          🔄 Reiniciar Datos Demo
        </button>
      </div>

      {/* Catálogo de Habitaciones */}
      <main className={styles.roomsGrid}>
        {processedRooms.length > 0 ? (
          processedRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onToggleFavorito={handleToggleFavorito}
              onOpenBooking={(r) => setModalRoom(r)}
            />
          ))
        ) : (
          <div className={styles.emptyResultsBox}>
            <span style={{ fontSize: '3rem' }}>🔍</span>
            <h3 style={{ color: '#fff', margin: '0.5rem 0' }}>No encontramos suites con ese criterio</h3>
            <p style={{ color: '#94a3b8', fontSize: '1rem', maxWidth: '500px', margin: '0 auto 1.5rem' }}>
              {soloFavoritos 
                ? 'Aún no has marcado ninguna suite con el corazón. Haz clic en el botón ❤️ de cualquier habitación para guardarla.'
                : 'Intenta buscar con otros términos o cambia la categoría seleccionada.'}
            </p>
            <button className="btn btn-gold" onClick={handleClearFilters}>
              Limpiar Todos los Filtros ✨
            </button>
          </div>
        )}
      </main>

      {/* Modal de Reserva con useActionState */}
      {modalRoom && (
        <BookingModal
          room={modalRoom}
          onClose={() => setModalRoom(null)}
          onConfirmSuccess={handleConfirmReservation}
        />
      )}
    </div>
  );
}
