import { useState, useEffect, useDebugValue } from 'react';

/**
 * 🏷️ Hook 5: useDebugValue
 * Muestra etiquetas en React DevTools sobre la disponibilidad del hotel.
 */
export function useRoomAvailability(initialStock) {
  const [stock, setStock] = useState(initialStock);

  // Sincronizar el stock local cuando cambie la prop desde el padre (ej. tras reservar)
  useEffect(() => {
    setStock(initialStock);
  }, [initialStock]);

  useDebugValue(
    stock > 0 
      ? `🟢 Disponible: ${stock} habitaciones` 
      : `🔴 ¡HABITACIÓN AGOTADA!`
  );

  const reservar = () => {
    if (stock > 0) {
      setStock((prev) => prev - 1);
      return true;
    }
    return false;
  };

  return {
    stock,
    isAvailable: stock > 0,
    reservar
  };
}