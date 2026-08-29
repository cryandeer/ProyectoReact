import { useState } from 'react';

const MenuModulos = () => {
  const [moduloActivo, setModuloActivo] = useState(null);

  const modulos = [
    { id: 1, nombre: "Programación Web (React)", horas: 120, docente: "Especialista INJU", icono: "⚛️" },
    { id: 2, nombre: "Bases de Datos SQL", horas: 90, docente: "Especialista INJU", icono: "🛢️" },
    { id: 3, nombre: "Lógica de Programación", horas: 80, docente: "Especialista INJU", icono: "🧠" }
  ];

  return (
    <section className="card modules-card">
      <div className="card-header">
        <span className="card-tag card-tag-accent">Plan de Estudios</span>
        <h2>Módulos Académicos 2026</h2>
        <p className="card-description">Selecciona una asignatura para desplegar su información técnica:</p>
      </div>

      <div className="chip-group">
        {modulos.map((mod) => (
          <button
            key={mod.id}
            className={`chip-btn ${moduloActivo?.id === mod.id ? 'active' : ''}`}
            onClick={() => setModuloActivo(mod)}
          >
            <span className="chip-icon">{mod.icono}</span>
            {mod.nombre}
          </button>
        ))}
      </div>

      {moduloActivo ? (
        <div className="info-box slide-down">
          <div className="info-box-header">
            <h3>{moduloActivo.icono} {moduloActivo.nombre}</h3>
          </div>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Carga Horaria</span>
              <span className="info-value">{moduloActivo.horas} Horas</span>
            </div>
            <div className="info-item">
              <span className="info-label">Docente Encargado</span>
              <span className="info-value">{moduloActivo.docente}</span>
            </div>
          </div>
          <button className="btn btn-close" onClick={() => setModuloActivo(null)}>
            Cerrar detalle
          </button>
        </div>
      ) : (
        <div className="placeholder-box">
          <p>💡 Haz clic en cualquier módulo para consultar sus datos.</p>
        </div>
      )}
    </section>
  );
};

export default MenuModulos;