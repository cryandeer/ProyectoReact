import { useDeferredValue } from 'react';
import styles from './Hotel.module.css';

export default function SearchFilter({ 
  searchTerm, 
  setSearchTerm, 
  categoriaActiva, 
  setCategoriaActiva,
  isPendingTransition,
  soloFavoritos,
  setSoloFavoritos,
  favoritosCount = 0,
  ordenamiento,
  setOrdenamiento,
  onClearFilters
}) {
  const deferredSearch = useDeferredValue(searchTerm);
  
  const categorias = [
    { id: "Todas", label: "Todas las Suites", icon: "✨" },
    { id: "Suite", label: "Suites Presidenciales", icon: "👑" },
    { id: "Familiar", label: "Villas Familiares", icon: "🌴" },
    { id: "Individual", label: "Ejecutivas & Tech", icon: "💼" }
  ];

  const isUpdatingSearch = searchTerm !== deferredSearch;
  const hasActiveFilters = searchTerm !== "" || categoriaActiva !== "Todas" || soloFavoritos || ordenamiento !== "destacadas";

  return (
    <section className={styles.searchDock}>
      {/* Barra de Búsqueda y Ordenamiento */}
      <div className={styles.searchTopRow}>
        <div className={styles.searchInputWrapper}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Busca por suite, ubicación (Costa del Sol, Jucuapa, Alegría) o amenidades..."
            className={styles.luxuryInput}
          />
          {isUpdatingSearch && (
            <span className={styles.transitionBadge} style={{ position: 'absolute', right: '16px', top: '16px' }}>
              ⚡ useDeferredValue...
            </span>
          )}
        </div>

        {/* Selector de Ordenamiento */}
        <div className={styles.sortWrapper}>
          <label className={styles.sortLabel}>Ordenar:</label>
          <select 
            value={ordenamiento} 
            onChange={(e) => setOrdenamiento(e.target.value)}
            className={styles.sortSelect}
          >
            <option value="destacadas">🌟 Recomendadas</option>
            <option value="precio-asc">💵 Menor Precio</option>
            <option value="precio-desc">💎 Mayor Precio</option>
            <option value="rating-desc">⭐ Mejor Calificadas</option>
          </select>
        </div>
      </div>

      {/* Píldoras de Categorías y Botón de Favoritos */}
      <div className={styles.filterPills}>
        <span className={styles.pillLabel}>Categorías:</span>
        {categorias.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategoriaActiva(cat.id)}
            className={`${styles.categoryPill} ${categoriaActiva === cat.id ? styles.categoryPillActive : ''}`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}

        {/* Botón Filtro de Favoritos */}
        <button
          type="button"
          onClick={() => setSoloFavoritos(!soloFavoritos)}
          className={`${styles.favFilterPill} ${soloFavoritos ? styles.favFilterPillActive : ''}`}
          title="Filtrar solo habitaciones marcadas con corazón"
        >
          <span>❤️</span>
          <span>Mis Favoritos ({favoritosCount})</span>
        </button>

        {hasActiveFilters && (
          <button 
            type="button"
            onClick={onClearFilters}
            className={styles.clearFilterBtn}
            title="Restablecer todos los filtros"
          >
            ✕ Limpiar
          </button>
        )}

        {isPendingTransition && (
          <span className={styles.transitionBadge}>
            ⏳ useTransition activo...
          </span>
        )}
      </div>
    </section>
  );
}
