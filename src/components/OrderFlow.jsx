import React, { useState } from 'react';
import { MessageCircle, Check } from 'lucide-react';

const OrderFlow = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        size: '',
        flavor: '',
        date: ''
    });

    const handleSelect = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const generateWhatsAppLink = () => {
        const text = `Hi Sugar Bloom! I'd like to order a custom cake.%0A%0A*Order Details:*%0A- Size: ${formData.size || 'Not selected'}%0A- Flavor: ${formData.flavor || 'Not selected'}%0A- Date needed: ${formData.date || 'Not selected'}%0A%0ACould you please consult on the design?`;
        return `https://wa.me/6281234567890?text=${text}`;
    };

    const sizes = ['Bento (10cm)', 'Mini (14cm)', 'Regular (16cm)', 'Large (20cm)'];
    const flavors = ['Vanilla Berry', 'Choco Fudge', 'Matcha Cream', 'Lemon Curd'];

    return (
        <section id="order" style={{ background: 'var(--color-background)', padding: '6rem 1rem' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="text-center" style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Start Your Order</h2>
                    <p style={{ color: 'var(--color-text-light)' }}>Follow these simple steps to customize your cake.</p>
                </div>

                <div style={{
                    background: '#fff',
                    padding: '2rem',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-md)'
                }}>
                    {/* Progress Steps */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', position: 'relative' }}>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: step >= i ? 'var(--color-primary)' : '#eee',
                                color: step >= i ? '#fff' : '#aaa',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 600,
                                position: 'relative',
                                zIndex: 1
                            }}>
                                {step > i ? <Check size={20} /> : i}
                            </div>
                        ))}
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '0',
                            width: '100%',
                            height: '2px',
                            background: '#eee',
                            transform: 'translateY(-50%)',
                            zIndex: 0
                        }}>
                            <div style={{
                                width: `${((step - 1) / 2) * 100}%`,
                                height: '100%',
                                background: 'var(--color-primary)',
                                transition: 'width 0.3s ease'
                            }}></div>
                        </div>
                    </div>

                    {/* Step Content */}
                    <div style={{ minHeight: '300px' }}>
                        {step === 1 && (
                            <div>
                                <h3 style={{ marginBottom: '1.5rem' }}>Choose Cake Size</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    {sizes.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => handleSelect('size', s)}
                                            style={{
                                                padding: '1.5rem',
                                                border: formData.size === s ? '2px solid var(--color-primary)' : '1px solid #ddd',
                                                borderRadius: 'var(--radius-sm)',
                                                background: formData.size === s ? '#fff0f5' : '#fff',
                                                fontSize: '1.1rem',
                                                fontWeight: 500
                                            }}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div>
                                <h3 style={{ marginBottom: '1.5rem' }}>Choose Flavor</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    {flavors.map(f => (
                                        <button
                                            key={f}
                                            onClick={() => handleSelect('flavor', f)}
                                            style={{
                                                padding: '1.5rem',
                                                border: formData.flavor === f ? '2px solid var(--color-primary)' : '1px solid #ddd',
                                                borderRadius: 'var(--radius-sm)',
                                                background: formData.flavor === f ? '#fff0f5' : '#fff',
                                                fontSize: '1.1rem',
                                                fontWeight: 500
                                            }}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="text-center">
                                <h3 style={{ marginBottom: '1.5rem' }}>Select Date</h3>
                                <input
                                    type="date"
                                    onChange={(e) => handleSelect('date', e.target.value)}
                                    value={formData.date}
                                    style={{
                                        padding: '1rem',
                                        fontSize: '1.1rem',
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid #ddd',
                                        width: '100%',
                                        marginBottom: '2rem'
                                    }}
                                />

                                <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: 'var(--radius-sm)', marginBottom: '2rem' }}>
                                    <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Summary:</p>
                                    <p>Size: {formData.size || '-'}</p>
                                    <p>Flavor: {formData.flavor || '-'}</p>
                                    <p>Date: {formData.date || '-'}</p>
                                </div>

                                <a
                                    href={generateWhatsAppLink()}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-primary"
                                    style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
                                >
                                    <MessageCircle style={{ marginRight: '0.5rem' }} /> Consult on WhatsApp
                                </a>
                            </div>
                        )}
                    </div>

                    <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                        {step > 1 && (
                            <button
                                onClick={() => setStep(s => s - 1)}
                                className="btn"
                                style={{ background: '#eee' }}
                            >
                                Back
                            </button>
                        )}

                        {step < 3 && (
                            <button
                                onClick={() => setStep(s => s + 1)}
                                className="btn btn-secondary"
                                style={{ marginLeft: 'auto' }}
                                disabled={step === 1 && !formData.size || step === 2 && !formData.flavor}
                            >
                                Next Step
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default OrderFlow;
