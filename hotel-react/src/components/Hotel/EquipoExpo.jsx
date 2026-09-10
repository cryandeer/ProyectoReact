import styles from './Hotel.module.css';

export default function EquipoExpo() {
  const hooksExplicados = [
    {
      nombre: "useTransition",
      encargado: "Anderson",
      proposito: "Filtrado fluido de suites sin congelar la UI",
      codigo: "const [isPending, startTransition] = useTransition();\nstartTransition(() => setCategoria(cat));"
    },
    {
      nombre: "useDeferredValue",
      encargado: "Anderson",
      proposito: "Búsqueda por texto en tiempo real sin trabar el teclado",
      codigo: "const deferredSearch = useDeferredValue(searchTerm);"
    },
    {
      nombre: "useActionState",
      encargado: "Xiomara Pineda",
      proposito: "Formulario de reserva con validación y estados de envío",
      codigo: "const [state, formAction, isPending] = useActionState(procesarReserva, { success: false });"
    },
    {
      nombre: "useOptimistic",
      encargado: "Xiomara Pineda",
      proposito: "Actualización instantánea de favoritos/reserva en UI",
      codigo: "const [optimisticRooms, setOptimisticRooms] = useOptimistic(rooms, (state, update) => ...);"
    },
    {
      nombre: "useDebugValue",
      encargado: "Xiomara Pineda",
      proposito: "Custom Hook useRoomAvailability con etiquetas en React DevTools",
      codigo: "useDebugValue(stock > 0 ? '🟢 Disponible' : '🔴 Agotado');"
    }
  ];

  return (
    <div className={`fade-in ${styles.teamSection}`}>
      {/* Encabezado del Equipo */}
      <section className={styles.teamHeaderCard}>
        <span className={styles.resortBadge}>🎓 INSTITUTO NACIONAL DE JUCUAPA</span>
        <h1 className={styles.heroTitle}>Equipo 3 • Módulo de React 2026</h1>
        <p className={styles.heroSubtitle}>
          Proyecto Asignado: <strong>Sistema de Reserva de Habitaciones de Hotel en Tiempo Real</strong> con 5 Hooks Avanzados e Interactividad.
        </p>
      </section>

      {/* Tarjetas de Integrantes */}
      <section className={styles.membersGrid}>
        <div className={styles.memberCard}>
          <div className={styles.memberHeader}>
            <div className={styles.memberAvatar}>👨‍💻</div>
            <div>
              <h3 className={styles.memberName}>Anderson</h3>
              <span className={styles.memberRole}>Desarrollo Frontend & Optimización</span>
            </div>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>
            Encargado de la arquitectura de rendimiento, catálogo interactivo y componentes de búsqueda fluida.
          </p>
          <ul className={styles.memberTopics}>
            <li>⚡ <strong>Tema a Exponer:</strong> useTransition (Filtrado de categorías)</li>
            <li>🔍 <strong>Tema a Exponer:</strong> useDeferredValue (Búsqueda en tiempo real)</li>
          </ul>
        </div>

        <div className={styles.memberCard}>
          <div className={styles.memberHeader}>
            <div className={styles.memberAvatar}>👩‍💻</div>
            <div>
              <h3 className={styles.memberName}>Xiomara Pineda</h3>
              <span className={styles.memberRole}>Gestión de Estado & DevTools</span>
            </div>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.88rem' }}>
            Encargada del flujo de confirmación de reservas, estado optimista de la UI y depuración de hooks.
          </p>
          <ul className={styles.memberTopics}>
            <li>📝 <strong>Tema a Exponer:</strong> useActionState (Formulario de reserva)</li>
            <li>❤️ <strong>Tema a Exponer:</strong> useOptimistic (Favoritos instantáneos)</li>
            <li>🏷️ <strong>Tema a Exponer:</strong> useDebugValue (Custom Hook DevTools)</li>
          </ul>
        </div>
      </section>

      {/* Explicación Técnica de los 5 Hooks */}
      <section>
        <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1rem' }}>
          Demostración Técnica de los 5 Hooks
        </h2>
        <div className={styles.hooksGridDeep}>
          {hooksExplicados.map((hook, index) => (
            <div key={index} className={styles.hookDeepCard}>
              <div className={styles.hookDeepHeader}>
                <span className={styles.hookDeepTitle}>{index + 1}. {hook.nombre}</span>
                <span className={styles.hookDeepBadge}>{hook.encargado}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{hook.proposito}</p>
              <pre className={styles.codeSnippet}>
                <code>{hook.codigo}</code>
              </pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}