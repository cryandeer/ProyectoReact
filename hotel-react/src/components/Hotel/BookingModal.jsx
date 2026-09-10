import { useState, useActionState } from 'react';
import styles from './Hotel.module.css';

export default function BookingModal({ room, onClose, onConfirmSuccess }) {
  // Fechas iniciales por defecto: Hoy y Pasado mañana
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 2);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(todayStr);
  const [checkOut, setCheckOut] = useState(tomorrowStr);
  const [huespedes, setHuespedes] = useState("2 Huéspedes");
  const [metodoPago, setMetodoPago] = useState("Tarjeta de Crédito / Débito");

  // Cálculo reactivo de número de noches
  const calculateNights = (inDate, outDate) => {
    const diffTime = new Date(outDate) - new Date(inDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const currentNights = calculateNights(checkIn, checkOut);
  const currentSubtotal = currentNights * room.precio;
  const currentTax = Math.round(currentSubtotal * 0.13); // 13% impuesto de turismo / IVA El Salvador
  const currentTotal = currentSubtotal + currentTax;

  // 📝 Hook: useActionState (Tema de Xiomara Pineda)
  async function procesarReserva(previousState, formData) {
    const cliente = formData.get("cliente");
    const email = formData.get("email");
    const formCheckIn = formData.get("checkIn") || checkIn;
    const formCheckOut = formData.get("checkOut") || checkOut;
    const formHuespedes = formData.get("huespedes") || huespedes;
    const formMetodoPago = formData.get("metodoPago") || metodoPago;

    if (!cliente || cliente.trim().length < 3) {
      return { error: "Por favor ingresa un nombre completo válido (mínimo 3 caracteres).", success: false };
    }
    if (!email || !email.includes("@")) {
      return { error: "Por favor ingresa un correo electrónico válido para tu confirmación.", success: false };
    }
    if (new Date(formCheckOut) <= new Date(formCheckIn)) {
      return { error: "La fecha de salida (Check-out) debe ser posterior a la fecha de llegada.", success: false };
    }

    const nochesCalculadas = calculateNights(formCheckIn, formCheckOut);
    if (nochesCalculadas < 1) {
      return { error: "Debes reservar al menos 1 noche.", success: false };
    }

    // Delay de red simulado (1s) para experimentar useActionState isPending
    await new Promise((res) => setTimeout(res, 900));

    const voucherId = `AURORA-${Math.floor(10000 + Math.random() * 90000)}`;
    const subtotal = nochesCalculadas * room.precio;
    const tax = Math.round(subtotal * 0.13);
    const total = subtotal + tax;

    onConfirmSuccess(room.id, {
      cliente,
      voucherId,
      roomName: room.nombre,
      checkIn: formCheckIn,
      checkOut: formCheckOut,
      total
    });

    return {
      success: true,
      error: null,
      mensaje: "¡Reserva Confirmada Exclusivamente para ti!",
      voucher: voucherId,
      subtotal,
      tax,
      total,
      noches: nochesCalculadas,
      checkIn: formCheckIn,
      checkOut: formCheckOut,
      huespedes: formHuespedes,
      metodoPago: formMetodoPago,
      cliente,
      email
    };
  }

  const [state, formAction, isPending] = useActionState(procesarReserva, {
    error: null,
    success: false
  });

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalVoucher}>
        <div className={styles.voucherHeader}>
          <div className={styles.voucherBadge}>💎 VOUCHER OFICIAL AURORA</div>
          <h3 className={styles.voucherTitle}>
            {state.success ? "¡Confirmación de Hospedaje!" : "Completar Reserva de Suite"}
          </h3>
          <p className={styles.voucherSubtitle}>
            {room.nombre} — <strong>${room.precio} USD / noche</strong>
          </p>
        </div>

        {state.error && <div className={styles.formError}>⚠️ {state.error}</div>}

        {state.success ? (
          <div className={`${styles.successReceipt} printableVoucher`}>
            <div className={styles.receiptTopHeader}>
              <span className={styles.receiptBrand}>AURORA RESORT & LUXURY SUITES</span>
              <span className={styles.receiptStatus}>CONFIRMADO 🟢</span>
            </div>

            <h4 style={{ fontSize: '1.25rem', color: '#fff', margin: '0.75rem 0' }}>
              🎉 {state.mensaje}
            </h4>

            <div className={styles.receiptCodeBox}>
              <span className={styles.receiptCodeLabel}>CÓDIGO DE VOUCHER:</span>
              <span className={styles.receiptCode}>{state.voucher}</span>
            </div>

            <div className={styles.receiptDetailsGrid}>
              <div className={styles.receiptDetailItem}>
                <span>Huésped Principal:</span>
                <strong>{state.cliente}</strong>
              </div>
              <div className={styles.receiptDetailItem}>
                <span>Correo de Envío:</span>
                <strong>{state.email}</strong>
              </div>
              <div className={styles.receiptDetailItem}>
                <span>Check-in (Entrada):</span>
                <strong>📅 {state.checkIn} (15:00 hrs)</strong>
              </div>
              <div className={styles.receiptDetailItem}>
                <span>Check-out (Salida):</span>
                <strong>📅 {state.checkOut} (11:00 hrs)</strong>
              </div>
              <div className={styles.receiptDetailItem}>
                <span>Estancia:</span>
                <strong>🌙 {state.noches} {state.noches === 1 ? 'noche' : 'noches'} ({state.huespedes})</strong>
              </div>
              <div className={styles.receiptDetailItem}>
                <span>Método de Pago:</span>
                <strong>💳 {state.metodoPago}</strong>
              </div>
            </div>

            {/* Desglose de Facturación */}
            <div className={styles.priceBreakdown}>
              <div className={styles.priceRow}>
                <span>Tarifa Base (${room.precio} x {state.noches} noches):</span>
                <span>${state.subtotal} USD</span>
              </div>
              <div className={styles.priceRow}>
                <span>Impuesto Turístico & IVA (13%):</span>
                <span>${state.tax} USD</span>
              </div>
              <div className={`${styles.priceRow} ${styles.priceRowTotal}`}>
                <span>Total Final Garantizado:</span>
                <span style={{ color: '#fde047', fontSize: '1.25rem' }}>${state.total} USD</span>
              </div>
            </div>

            <div className={styles.receiptActions}>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ flex: 1 }}
                onClick={() => window.print()}
                title="Imprimir o guardar como PDF"
              >
                🖨️ Imprimir Voucher
              </button>
              <button 
                type="button"
                className="btn btn-gold" 
                style={{ flex: 1.2 }} 
                onClick={onClose}
              >
                Volver al Catálogo ✨
              </button>
            </div>
          </div>
        ) : (
          <form action={formAction}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Nombre Completo del Huésped:</label>
              <input 
                name="cliente" 
                type="text" 
                placeholder="Ej: Anderson Alvarado" 
                required 
                className={styles.modalInput} 
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Correo Electrónico para Voucher:</label>
              <input 
                name="email" 
                type="email" 
                placeholder="anderson@inju.edu.sv" 
                required 
                className={styles.modalInput} 
              />
            </div>

            {/* Fila de Fechas de Check-in y Check-out */}
            <div className={styles.formRowTwo}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Llegada (Check-in):</label>
                <input 
                  name="checkIn" 
                  type="date" 
                  min={todayStr}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required 
                  className={styles.modalInput} 
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Salida (Check-out):</label>
                <input 
                  name="checkOut" 
                  type="date" 
                  min={checkIn}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required 
                  className={styles.modalInput} 
                />
              </div>
            </div>

            {/* Huéspedes y Forma de Pago */}
            <div className={styles.formRowTwo}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Huéspedes:</label>
                <select
                  name="huespedes"
                  value={huespedes}
                  onChange={(e) => setHuespedes(e.target.value)}
                  className={styles.modalSelect}
                >
                  <option value="1 Huésped">1 Huésped</option>
                  <option value="2 Huéspedes">2 Huéspedes</option>
                  <option value="3 Huéspedes">3 Huéspedes</option>
                  <option value="4+ Huéspedes">4+ Huéspedes (Familiar)</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Método de Pago:</label>
                <select
                  name="metodoPago"
                  value={metodoPago}
                  onChange={(e) => setMetodoPago(e.target.value)}
                  className={styles.modalSelect}
                >
                  <option value="Tarjeta de Crédito / Débito">💳 Tarjeta Crédito / Débito</option>
                  <option value="Transferencia Bancaria">🏦 Transferencia Bancaria</option>
                  <option value="Pago al Registrarse en Recepción">🛎️ Pago al Registrarse</option>
                </select>
              </div>
            </div>

            {/* Resumen de Tarifas Reactivo */}
            <div className={styles.liveCalculationBox}>
              <div className={styles.liveCalcRow}>
                <span>Estancia calculada:</span>
                <strong>{currentNights} {currentNights === 1 ? 'noche' : 'noches'}</strong>
              </div>
              <div className={styles.liveCalcRow}>
                <span>Subtotal ({currentNights} x ${room.precio}):</span>
                <span>${currentSubtotal} USD</span>
              </div>
              <div className={styles.liveCalcRow}>
                <span>IVA & Tasa Turística (13%):</span>
                <span>${currentTax} USD</span>
              </div>
              <div className={`${styles.liveCalcRow} ${styles.liveCalcTotal}`}>
                <span>Total Estimado:</span>
                <span style={{ color: '#fde047', fontWeight: '800' }}>${currentTotal} USD</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button 
                type="button" 
                className="btn btn-ghost" 
                style={{ flex: 1 }} 
                onClick={onClose} 
                disabled={isPending}
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="btn btn-gold" 
                style={{ flex: 1.2 }} 
                disabled={isPending}
              >
                {isPending ? "Emitiendo Voucher..." : `Confirmar Reserva ($${currentTotal})`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
