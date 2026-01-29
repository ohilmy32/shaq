import React from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon } from './Icons';

const Navigation = () => {
    return (
        <nav style={{
            position: 'fixed',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '90%',
            maxWidth: '1200px',
            backgroundColor: 'var(--color-surface-dark)',
            borderRadius: 'var(--radius-nav)',
            padding: '16px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 1000,
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
        }}>
            <Link to="/" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: 'var(--color-white)',
                fontWeight: 700,
                fontSize: '1.25rem',
                textDecoration: 'none'
            }}>
                <div style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: 'var(--color-accent)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <HeartIcon style={{ stroke: 'white' }} />
                </div>
                Naseeb
            </Link>
            <div style={{ display: 'flex', gap: '32px' }}>
                <Link to="/methodology" style={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'color 0.3s ease'
                }}>Methodology</Link>
                <Link to="/success-stories" style={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    transition: 'color 0.3s ease'
                }}>Success Stories</Link>
            </div>
            <a href="#" style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'var(--color-white)',
                padding: '10px 24px',
                borderRadius: 'var(--radius-button)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                transition: 'all 0.3s ease'
            }}>Download App</a>
        </nav>
    );
};

export default Navigation;
