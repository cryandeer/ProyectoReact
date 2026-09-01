import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

// Páginas modularizadas (con ./ al inicio)
import Home from './pages/home/Home';
import About from './pages/about/About';
import Galeria from './pages/galerias/Galeria';
import Ubicacion from './pages/ubicacion/Ubicacion';

function App() {
  return (
    <Router>
      <div className="app-layout">
        {/* Navbar con enlaces del Router */}
        <Navbar />

        {/* Header Principal */}
        <header className="main-header">
          <div className="badge-pill">✨ Promoción INJU 2026</div>
          <h1>DESARROLLO DE SOFTWARE</h1>
          <p className="subtitle">Instituto Nacional de Jucuapa — Plataforma Interactiva</p>
        </header>

        {/* Contenedor de Rutas */}
        <main className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/galerias" element={<Galeria />} />
            <Route path="/ubicacion" element={<Ubicacion />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;