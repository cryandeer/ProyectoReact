import { useActionState } from 'react';
import styles from './Hotel.module.css';

export default function BookingModal({ room, onClose, onConfirmSuccess }) {
  async function procesarReserva(previousState, formData) {
    const cliente = formData.get("cliente");
    const noches = formData.get("noches");
    const email = formData.get("email");

    if (!cliente || cliente.trim().length < 3) {
      return { error: "Por favor ingresa un nombre completo válido (mínimo 3 letras).", success: false };
    }
    if (!email || !email.includes("@")) {
      return { error: "Por favor ingresa un correo electrónico válido.", success: false };
    }
    if (!noches || Number(noches) < 1) {
      return { error: "Debes reservar al menos 1 noche.", success: false };
    }

    // Delay de red simulado (1s)
    await new Promise((res) => setTimeout(res, 900));

    const voucherId = `AURORA-${Math.floor(10000 + Math.random() * 90000)}`;
    onConfirmSuccess(room.id);

    return {
      success: true,
      error: null,
      mensaje: `¡Reserva Confirmada Exclusivamente para ti!`,
      voucher: voucherId,
      total: Number(noches) * room.precio,
      noches: Number(noches),
      cliente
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
          <h3 className={styles.voucherTitle}>Voucher de Reserva 💎</h3>
          <p className={styles.voucherSubtitle}>
            {room.nombre} — <strong>${room.precio} USD / noche</strong>
          </p>
        </div>

        {state.error && <div className={styles.formError}>⚠️ {state.error}</div>}

        {state.success ? (
          <div className={styles.successReceipt}>
            <h4 style={{ fontSize: '1.25rem', color: '#fff' }}>🎉 {state.mensaje}</h4>
            <p style={{ margin: '0.4rem 0', fontSize: '0.9rem' }}>
              Huésped Principal: <strong>{state.cliente}</strong>
            </p>
            <div className={styles.receiptCode}>
              CÓDIGO: {state.voucher}
            </div>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fde047' }}>
              Total ({state.noches} noches): ${state.total} USD
            </p>
            <button 
              className="btn btn-gold" 
              style={{ marginTop: '1.25rem', width: '100%' }} 
              onClick={onClose}
            >
              Completar y Volver al Catálogo ✨
            </button>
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
                placeholder="anderson@aurora-resort.com" 
                required 
                className={styles.modalInput} 
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Número de Noches:</label>
              <input 
                name="noches" 
                type="number" 
                min="1" 
                max="30" 
                defaultValue="1" 
                required 
                className={styles.modalInput} 
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.75rem' }}>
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
                style={{ flex: 1 }} 
                disabled={isPending}
              >
                {isPending ? "Emitiendo Reserva..." : "Confirmar ($)"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}