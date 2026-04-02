import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NotFound = () => {
  return (
    <>
      <Header />
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '6rem', fontWeight: '700', color: '#1a1a2e', margin: '0' }}>404</h1>
        <h2 style={{ fontSize: '1.5rem', color: '#4a4a68', marginBottom: '1rem' }}>Page Not Found</h2>
        <p style={{ color: '#6b7280', marginBottom: '2rem', maxWidth: '400px' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '12px 24px',
            backgroundColor: '#1a1a2e',
            color: '#fff',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: '500',
            transition: 'opacity 0.2s'
          }}
        >
          ← Back to Home
        </Link>
      </div>
      <Footer />
    </>
  );
};

export default NotFound;
