import React from 'react';
import { HeartIcon, ArrowUpIcon } from './Icons';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer style={{
            backgroundColor: 'var(--color-surface-dark)',
            color: 'var(--color-white)',
            padding: '80px 0 40px 0',
            borderRadius: 'var(--radius-card) var(--radius-card) 0 0',
            position: 'relative'
        }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 1fr 1fr 1fr',
                    gap: '40px',
                    marginBottom: '60px'
                }}>
                    <div>
                        <h2 style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            fontSize: '1.5rem',
                            marginBottom: '24px',
                            fontWeight: 700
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
                        </h2>
                        <p style={{
                            color: 'rgba(255,255,255,0.6)',
                            maxWidth: '300px',
                            fontSize: '1.125rem',
                            lineHeight: 1.6
                        }}>Halal, intentional, and intelligent matchmaking for the modern Muslim.</p>
                    </div>
                    {/* ... (Other footer columns) ... */}
                    <div>
                        <h4 style={{
                            color: 'var(--color-white)',
                            marginBottom: '24px',
                            fontSize: '1rem',
                            fontWeight: 700
                        }}>Company</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '12px' }}>
                                <a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}>About Us</a>
                            </li>
                            <li style={{ marginBottom: '12px' }}>
                                <a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}>Careers</a>
                            </li>
                            <li style={{ marginBottom: '12px' }}>
                                <a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}>Press</a>
                            </li>
                        </ul>
                    </div>
                    {/* Simplified for brevity as per user request to focus on main task, but keeping structure */}
                </div>
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '32px',
                    fontSize: '0.9rem',
                    color: 'rgba(255,255,255,0.4)'
                }}>
                    © 2023 Naseeb Inc. All rights reserved.
                </div>
                <div
                    onClick={scrollToTop}
                    style={{
                        position: 'absolute',
                        bottom: '40px',
                        right: '40px',
                        width: '48px',
                        height: '48px',
                        backgroundColor: 'var(--color-accent)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.2s'
                    }}
                >
                    <ArrowUpIcon />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
