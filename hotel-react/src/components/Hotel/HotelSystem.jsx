import { useState, useTransition, useOptimistic, useDeferredValue } from 'react';
import { INITIAL_ROOMS } from '../../data/roomsData';
import SearchFilter from './SearchFilter';
import RoomCard from './RoomCard';
import BookingModal from './BookingModal';
import styles from './Hotel.module.css';

export default function HotelSystem() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [modalRoom, setModalRoom] = useState(null);

  // 1️⃣ Hook: useTransition
  const [isPendingTransition, startTransition] = useTransition();

  // 2️⃣ Hook: useDeferredValue
  const deferredSearchTerm = useDeferredValue(searchTerm);

  // 4️⃣ Hook: useOptimistic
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
    startTransition(async () => {
      setOptimisticRooms({ type: 'FAVORITE', roomId });
      await new Promise((res) => setTimeout(res, 500));
      setRooms((prev) =>
        prev.map((r) => (r.id === roomId ? { ...r, favorito: !r.favorito } : r))
      );
    });
  };

  const handleConfirmReservation = (roomId) => {
    startTransition(async () => {
      setOptimisticRooms({ type: 'RESERVE', roomId });
      setRooms((prev) =>
        prev.map((r) =>
          r.id === roomId ? { ...r, reservada: true, stock: Math.max(0, r.stock - 1) } : r
        )
      );
    });
  };

  const filteredRooms = optimisticRooms.filter((room) => {
    const matchCat = categoria === "Todas" || room.tipo === categoria;
    const matchSearch =
      room.nombre.toLowerCase().includes(deferredSearchTerm.toLowerCase()) ||
      room.ubicacion.toLowerCase().includes(deferredSearchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="fade-in">
      {/* Hero Banner de Lujo */}
      <header className={styles.heroSection}>
        <div className={styles.resortBadge}>
          <span>✨</span> AURORA RESORT & LUXURY SUITES
        </div>
        <h1 className={styles.heroTitle}>
          Experiencias de Hospedaje Inolvidables
        </h1>
        <p className={styles.heroSubtitle}>
          Descubre el paraíso del descanso en El Salvador. Habitaciones exclusivas, vistas panorámicas y reserva instantánea en tiempo real.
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
            <span className={styles.statLabel}>Garantía Exclusiva</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>👥 Anderson & Xiomara</span>
            <span className={styles.statLabel}>Equipo 3 • INJU 2026</span>
          </div>
        </div>
      </header>

      {/* Panel Inspector de Hooks en Vivo */}
      <section className={styles.hooksInspector}>
        <div className={styles.hooksHeader}>
          <span className={styles.hooksTitle}>
            <span>⚡</span> Panel Técnico de Hooks Asignados (Equipo 3)
          </span>
          <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}>
            ● 5 Hooks Activos
          </span>
        </div>
        <div className={styles.hooksGrid}>
          <div className={styles.hookCard}>
            <span className={styles.hookName}>1. useTransition</span>
            <p className={styles.hookTag}>Filtros fluidos sin congelar UI</p>
          </div>
          <div className={styles.hookCard}>
            <span className={styles.hookName}>2. useDeferredValue</span>
            <p className={styles.hookTag}>Búsqueda diferida en vivo</p>
          </div>
          <div className={styles.hookCard}>
            <span className={styles.hookName}>3. useActionState</span>
            <p className={styles.hookTag}>Formulario y validación</p>
          </div>
          <div className={styles.hookCard}>
            <span className={styles.hookName}>4. useOptimistic</span>
            <p className={styles.hookTag}>Favoritos instantáneos</p>
          </div>
          <div className={styles.hookCard}>
            <span className={styles.hookName}>5. useDebugValue</span>
            <p className={styles.hookTag}>DevTools Status Hook</p>
          </div>
        </div>
      </section>

      {/* Buscador Luxury */}
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categoriaActiva={categoria}
        setCategoriaActiva={handleCategoryChange}
        isPendingTransition={isPendingTransition}
      />

      {/* Grid de Habitaciones */}
      <main className={styles.roomsGrid}>
        {filteredRooms.length > 0 ? (
          filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onToggleFavorito={handleToggleFavorito}
              onOpenBooking={(r) => setModalRoom(r)}
            />
          ))
        ) : (
          <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '4rem 1rem' }}>
            <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
              No encontramos habitaciones disponibles con ese criterio. Prueba otra categoría.
            </p>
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