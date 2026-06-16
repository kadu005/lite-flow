import React from 'react';

export const Header: React.FC = () => {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logo}>
          MeuSite
        </div>

        {/* Navegação */}
        <nav style={styles.nav}>
          <a href="#" style={styles.link}>Início</a>
          <a href="#sobre" style={styles.link}>Sobre</a>
          <a href="#contato" style={styles.link}>Contato</a>
        </nav>
      </div>
    </header>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    fontFamily: 'sans-serif',
  },
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '1rem 1.5rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#0f172a',
  },
  nav: {
    display: 'flex',
    gap: '1.5rem',
  },
  link: {
    textDecoration: 'none',
    color: '#475569',
    fontWeight: 500,
  },
};