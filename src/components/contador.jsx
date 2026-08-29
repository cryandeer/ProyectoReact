import { useState } from 'react';

const Contador = ({ initCounter = 0 }) => {
  const [counter, setCounter] = useState(initCounter);

  return (
    <section className="card counter-card">
      <div className="card-header">
        <span className="card-tag">Estado Interactivo</span>
        <h2>Contador General</h2>
      </div>

      <div className="counter-display">
        <span className="counter-value">{counter}</span>
      </div>

      <div className="counter-actions">
        <button className="btn btn-secondary" onClick={() => setCounter(counter - 1)}>-1</button>
        <button className="btn btn-outline" onClick={() => setCounter(initCounter)}>Reiniciar</button>
        <button className="btn btn-primary" onClick={() => setCounter(counter + 1)}>+1</button>
      </div>
    </section>
  );
};

export default Contador;