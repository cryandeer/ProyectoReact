const Navbar = ({ seccionActiva, setSeccionActiva }) => {
  const links = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'software', label: 'Desarrollo de Software', icon: '💻' },
    { id: 'galeria', label: 'Galería', icon: '🖼️' },
    { id: 'ubicacion', label: 'Ubicación', icon: '📍' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => setSeccionActiva('home')}>
          <span className="logo-badge">INJU</span>
          <span className="logo-text">Tech Portal</span>
        </div>

        <ul className="navbar-menu">
          {links.map((link) => (
            <li key={link.id}>
              <button
                className={`nav-btn ${seccionActiva === link.id ? 'active' : ''}`}
                onClick={() => setSeccionActiva(link.id)}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;