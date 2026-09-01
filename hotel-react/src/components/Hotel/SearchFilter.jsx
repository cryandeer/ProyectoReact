import { useDeferredValue } from 'react';
import styles from './Hotel.module.css';

export default function SearchFilter({ 
  searchTerm, 
  setSearchTerm, 
  categoriaActiva, 
  setCategoriaActiva,
  isPendingTransition 
}) {
  const deferredSearch = useDeferredValue(searchTerm);
  
  const categorias = [
    { id: "Todas", label: "Todas las Suites", icon: "✨" },
    { id: "Suite", label: "Suites Presidenciales", icon: "👑" },
    { id: "Familiar", label: "Villas Familiares", icon: "🌴" },
    { id: "Individual", label: "Ejecutivas & Tech", icon: "💼" }
  ];

  const isUpdatingSearch = searchTerm !== deferredSearch;

  return (
    <section className={styles.searchDock}>
      <div className={styles.searchInputWrapper}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Busca por suite, ubicación (Costa del Sol, Jucuapa, Usulután) o amenidad..."
          className={styles.luxuryInput}
        />
        {isUpdatingSearch && (
          <span className={styles.transitionBadge} style={{ position: 'absolute', right: '16px', top: '18px' }}>
            ⚡ Procesando (useDeferredValue)...
          </span>
        )}
      </div>

      <div className={styles.filterPills}>
        <span className={styles.pillLabel}>Categoría:</span>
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

        {isPendingTransition && (
          <span className={styles.transitionBadge}>
            ⏳ Actualizando catálogo (useTransition)...
          </span>
        )}
      </div>
    </section>
  );
}