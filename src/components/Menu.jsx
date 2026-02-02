import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Coffee, Cake, Sparkles } from 'lucide-react';
import { menuData } from '../data/menuData';

// Reusing gallery assets as placeholders for Specials if real photos aren't available yet
// In a real scenario we'd import the specific special menu photos
import vintageHeart from '../assets/vintage-heart.png';
import bearBento from '../assets/bear-bento.png';

const Menu = () => {
    const [activeTab, setActiveTab] = useState('dessert');
    const containerRef = useRef(null);
    const contentRef = useRef(null);

    // Context for animation
    const { contextSafe } = useGSAP({ scope: containerRef });

    const handleTabChange = contextSafe((tab) => {
        if (tab === activeTab) return;

        // Simple crossfade effect
        gsap.to(contentRef.current, {
            opacity: 0,
            y: 20,
            duration: 0.3,
            onComplete: () => {
                setActiveTab(tab);
                gsap.to(contentRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    clearProps: 'all'
                });
            }
        });
    });

    const categories = [
        { id: 'dessert', label: 'Desserts', icon: <Cake className="w-4 h-4" /> },
        { id: 'beverage', label: 'Beverages', icon: <Coffee className="w-4 h-4" /> },
        { id: 'special', label: 'Specials', icon: <Sparkles className="w-4 h-4" /> },
    ];

    return (
        <section id="menu" className="py-24 bg-brand-cream/30" ref={containerRef}>
            <div className="container-custom">
                <div className="text-center mb-16">
                    <span className="text-brand-pink font-serif italic text-xl mb-4 block">Cafe Menu</span>
                    <h2 className="text-4xl md:text-5xl text-brand-text mb-8">Taste our Sweetness</h2>

                    {/* Tabs */}
                    <div className="inline-flex p-1 bg-white rounded-full shadow-sm border border-gray-100">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => handleTabChange(cat.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === cat.id
                                        ? 'bg-brand-pink text-white shadow-md'
                                        : 'text-brand-text-light hover:text-brand-pink'
                                    }`}
                            >
                                {cat.icon}
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div ref={contentRef} className="min-h-[400px]">
                    {/* DESSERT TAB */}
                    {activeTab === 'dessert' && (
                        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                            {menuData.desserts.map((section) => (
                                <div key={section.category} className="bg-white p-8 rounded-2xl shadow-sm border border-brand-pink/10">
                                    <h3 className="font-serif text-2xl text-brand-text mb-6 border-b border-gray-100 pb-2">
                                        {section.category}
                                    </h3>
                                    <ul className="space-y-4">
                                        {section.items.map((item) => (
                                            <li key={item.name} className="flex justify-between items-end group">
                                                <div className="w-full relative overflow-hidden">
                                                    <span className="text-brand-text relative z-10 bg-white pr-2 group-hover:text-brand-pink transition-colors">
                                                        {item.name}
                                                    </span>
                                                    <div className="absolute bottom-1 left-0 w-full border-b border-dotted border-gray-300 -z-0" />
                                                </div>
                                                <span className="text-brand-text font-semibold pl-2 bg-white relative z-10">
                                                    {item.price}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* BEVERAGE TAB */}
                    {activeTab === 'beverage' && (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {menuData.beverages.map((section) => (
                                <div key={section.category} className="bg-white p-8 rounded-2xl shadow-sm border border-brand-pink/10 h-full">
                                    <h3 className="font-serif text-xl text-brand-text mb-6 flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-brand-pink" />
                                        {section.category}
                                    </h3>
                                    <ul className="space-y-3">
                                        {section.items.map((item) => (
                                            <li key={item.name} className="flex justify-between items-center text-sm">
                                                <span className="text-brand-text/80">{item.name}</span>
                                                <span className="text-brand-pink font-medium">{item.price}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* SPECIAL TAB */}
                    {activeTab === 'special' && (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                            {menuData.specials.map((item, index) => (
                                <div key={item.name} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                                    <div className="aspect-video bg-gray-100 rounded-xl mb-4 overflow-hidden relative">
                                        {/* Placeholder for now since we don't have individual food shots */}
                                        <div className="absolute inset-0 bg-brand-cream/50 flex items-center justify-center text-brand-text-light/30">
                                            <Sparkles className="w-8 h-8 opacity-50" />
                                        </div>
                                        {/* If we had images: <img src={...} /> */}
                                    </div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-serif text-lg text-brand-text">{item.name}</h4>
                                        <span className="bg-brand-pink/10 text-brand-pink text-xs font-bold px-2 py-1 rounded-full">
                                            {item.price}
                                        </span>
                                    </div>
                                    <p className="text-sm text-brand-text-light">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Menu;
