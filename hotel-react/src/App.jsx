import { useState } from 'react';
import Navbar from './components/Hotel/Navbar';
import HotelSystem from './components/Hotel/HotelSystem';
import Experiencias from './components/Hotel/Experiencias';
import Ubicacion from './components/Hotel/Ubicacion';
import EquipoExpo from './components/Hotel/EquipoExpo';
import Footer from './components/Hotel/Footer';
import FloatingConcierge from './components/Hotel/FloatingConcierge';
import ToastNotification from './components/Hotel/ToastNotification';

function App() {
  const [activeTab, setActiveTab] = useState('suites');
  const [globalToast, setGlobalToast] = useState(null);

  const triggerGlobalToast = (toastData) => {
    setGlobalToast(toastData);
    setTimeout(() => {
      setGlobalToast((curr) => (curr === toastData ? null : curr));
    }, 4500);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'suites':
        return <HotelSystem />;
      case 'experiencias':
        return <Experiencias />;
      case 'ubicacion':
        return <Ubicacion />;
      case 'equipo':
        return <EquipoExpo />;
      default:
        return <HotelSystem />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      {/* Alerta Toast Global */}
      <ToastNotification toast={globalToast} onClose={() => setGlobalToast(null)} />

      {/* Navbar con pestañas */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Contenido Dinámico */}
      <main className="main-container" style={{ flex: 1, width: '100%' }}>
        {renderContent()}
      </main>

      {/* Concierge Flotante 24/7 */}
      <FloatingConcierge onTriggerToast={triggerGlobalToast} />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;