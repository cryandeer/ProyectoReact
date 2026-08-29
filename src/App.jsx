import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import DesarrolloSoftware from './components/DesarrolloSoftware';
import Galeria from './components/Galeria';
import Ubicacion from './components/Ubicacion';

function App() {
  const [seccionActiva, setSeccionActiva] = useState('home');

  const renderSeccion = () => {
    switch (seccionActiva) {
      case 'home':
        return <Home setSeccionActiva={setSeccionActiva} />;
      case 'software':
        return <DesarrolloSoftware />;
      case 'galeria':
        return <Galeria />;
      case 'ubicacion':
        return <Ubicacion />;
      default:
        return <Home setSeccionActiva={setSeccionActiva} />;
    }
  };

  return (
    <div className="app-layout">
      {/* Barra de navegación superior */}
      <Navbar seccionActiva={seccionActiva} setSeccionActiva={setSeccionActiva} />

      {/* Header Principal */}
      <header className="main-header">
        <div className="badge-pill">✨ Promoción INJU 2026</div>
        <h1>DESARROLLO DE SOFTWARE</h1>
        <p className="subtitle">Instituto Nacional de Jucuapa — Plataforma Interactiva</p>
      </header>

      {/* Contenido Dinámico de la Sección */}
      <main className="main-container">
        {renderSeccion()}
      </main>

      {/* Pie de Página */}
      <footer className="main-footer">
        <p>© 2026 Instituto Nacional de Jucuapa — Jucuapa, Usulután, El Salvador.</p>
        <p style={{ marginTop: '0.4rem', color: '#64748b' }}>Diseñado con React + Vite</p>
      </footer>
    </div>
  );
}

export default App;