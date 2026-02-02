import React from 'react';
import { MapPin, Clock, Star } from 'lucide-react';

const VisitUs = () => {
    return (
        <section id="visit" style={{ padding: '6rem 1rem', background: '#fff' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

                {/* Info Side */}
                <div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Visit Our Studio</h2>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ background: '#f0f0f0', padding: '0.8rem', borderRadius: '50%', height: 'fit-content' }}>
                            <MapPin size={24} color="var(--color-primary)" />
                        </div>
                        <div>
                            <h4 style={{ marginBottom: '0.5rem' }}>Address</h4>
                            <p style={{ color: 'var(--color-text-light)' }}>
                                Ruko Golden Madrid 2, BSD City<br />
                                Tangerang Selatan, Indonesia
                            </p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ background: '#f0f0f0', padding: '0.8rem', borderRadius: '50%', height: 'fit-content' }}>
                            <Clock size={24} color="var(--color-primary)" />
                        </div>
                        <div>
                            <h4 style={{ marginBottom: '0.5rem' }}>Opening Hours</h4>
                            <p style={{ color: 'var(--color-text-light)' }}>
                                Tuesday - Sunday: 10:00 - 18:00<br />
                                Monday: Closed
                            </p>
                        </div>
                    </div>

                    {/* Google Rating */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        background: '#fff',
                        border: '1px solid #eee',
                        padding: '1rem 2rem',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <div style={{ marginRight: '1rem' }}>
                            <span style={{ fontSize: '1.5rem', fontWeight: 700, display: 'block' }}>4.7</span>
                            <div style={{ display: 'flex', gap: '2px' }}>
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="#FFD700" color="#FFD700" />)}
                            </div>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#666' }}>
                            Based on<br />287 Reviews
                        </div>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" style={{ height: '20px', marginLeft: '1.5rem' }} />
                    </div>

                    {/* Gluten Free Badge */}
                    <div style={{ marginTop: '3rem' }}>
                        <span style={{
                            display: 'inline-block',
                            padding: '0.5rem 1rem',
                            border: '1px solid var(--color-primary)',
                            borderRadius: '50px',
                            color: 'var(--color-primary)',
                            fontSize: '0.9rem',
                            fontWeight: 500
                        }}>
                            🌾 Gluten-free friendly options available
                        </span>
                    </div>
                </div>

                {/* Map Placeholder */}
                <div style={{
                    height: '400px',
                    background: '#eee',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15863.666666666666!2d106.66666666666667!3d-6.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTgnMDAuMCJTIDEwNsKwNDAnMDAuMCJF!5e0!3m2!1sen!2sid!4v1600000000000!5m2!1sen!2sid"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Map"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default VisitUs;
