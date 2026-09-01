import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p>© 2026 Instituto Nacional de Jucuapa — Jucuapa, Usulután, El Salvador.</p>
      <p className={styles.subtext}>Módulo 3.4 React con Router & CSS Modules</p>
    </footer>
  );
};

export default Footer;