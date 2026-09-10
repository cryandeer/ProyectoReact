import styles from './Hotel.module.css';

export default function ToastNotification({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className={styles.toastWrapper}>
      <div className={`${styles.toastItem} ${toast.type === 'gold' ? styles.toastGold : styles.toastEmerald}`}>
        <span className={styles.toastIcon}>{toast.icon || '✨'}</span>
        <div className={styles.toastContent}>
          <strong className={styles.toastTitle}>{toast.title || 'Notificación Aurora'}</strong>
          <p className={styles.toastMessage}>{toast.message}</p>
        </div>
        <button className={styles.toastClose} onClick={onClose} aria-label="Cerrar notificación">
          ✕
        </button>
      </div>
    </div>
  );
}
