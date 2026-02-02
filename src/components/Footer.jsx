import React from 'react';
import { Instagram, Facebook, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ background: '#f9f9f9', borderTop: '1px solid #eee', padding: '4rem 1rem 2rem' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>

                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600 }}>
                    Sugar Bloom Atelier
                </div>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <a href="#" style={{ padding: '10px', background: '#fff', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}>
                        <Instagram size={20} />
                    </a>
                    <a href="#" style={{ padding: '10px', background: '#fff', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}>
                        <Facebook size={20} />
                    </a>
                    <a href="#" style={{ padding: '10px', background: '#fff', borderRadius: '50%', boxShadow: 'var(--shadow-sm)' }}>
                        <Phone size={20} />
                    </a>
                </div>

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.9rem', color: 'var(--color-text-light)' }}>
                    <a href="#">Terms & Conditions</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Delivery Info</a>
                    <a href="#">FAQs</a>
                </div>

                <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.8rem', color: '#aaa' }}>
                    &copy; {new Date().getFullYear()} Sugar Bloom Atelier. All rights reserved.<br />
                    Designed with ❤️ for Cake Lovers.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
