import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Heart, ArrowUpRight } from 'lucide-react';

// Import Generated Assets
import vintageHeart from '../assets/vintage-heart.png';
import bearBento from '../assets/bear-bento.png';
import kpopCake from '../assets/kpop-cake.png';
import springBlossom from '../assets/spring-blossom.png';

gsap.registerPlugin(ScrollTrigger);

const cakes = [
    {
        id: 1,
        category: 'Vintage',
        name: 'Vintage Heart Cake',
        description: 'Intricate piping design with retro aesthetic.',
        price: 'start from 350k',
        image: vintageHeart,
        span: 'col-span-1 row-span-2' // Tall item
    },
    {
        id: 2,
        category: 'Bento',
        name: 'Bear Bento Cake',
        description: 'Hand-drawn cute bear character in lunchbox.',
        price: 'start from 85k',
        image: bearBento,
        span: 'col-span-1 row-span-1'
    },
    {
        id: 3,
        category: 'K-Pop',
        name: 'Idol Fan Event',
        description: 'Custom theme matching your bias colors.',
        price: 'start from 300k',
        image: kpopCake,
        span: 'col-span-1 row-span-1'
    },
    {
        id: 4,
        category: 'Seasonal',
        name: 'Spring Blossom',
        description: 'Edible floral wreath with lemon curd.',
        price: 'start from 450k',
        image: springBlossom,
        span: 'col-span-1 row-span-2'
    },
    // Reusing images for demo fullness if needed, or stick to 4 distinct ones
    {
        id: 5,
        category: 'Bento',
        name: 'Simple Pastel Bento',
        description: 'Minimalist two-tone pastel gradient.',
        price: 'start from 85k',
        image: bearBento, // Reuse for demo
        span: 'col-span-1 row-span-1'
    },
    {
        id: 6,
        category: 'Vintage',
        name: 'Cherub Heart',
        description: 'Classic white and pink with pearls.',
        price: 'start from 320k',
        image: vintageHeart, // Reuse
        span: 'col-span-1 row-span-1'
    }
];

const Gallery = () => {
    const containerRef = useRef(null);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial state for all cards
            gsap.set('.cake-card', { y: 100, opacity: 0, scale: 0.9 });

            // [NEW] Parallax Typography for Header
            // "Our Collections" moves faster (feels closer/lighter)
            gsap.to('.gallery-eyebrow', {
                y: -80,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1.5
                }
            });

            // "Curated Cake Gallery" moves standard
            gsap.to('.gallery-title', {
                y: -40,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                }
            });

            // Batch animation: Animates cards as they enter the viewport
            ScrollTrigger.batch('.cake-card', {
                interval: 0.1, // Batch items that come into view within 0.1s
                batchMax: 3,   // Max items per batch (good for grid rows)
                onEnter: batch => gsap.to(batch, {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: 'back.out(1.2)', // Slight bounce for premium feel
                    overwrite: true
                }),
                onLeaveBack: batch => gsap.to(batch, {
                    y: 50,
                    opacity: 0,
                    scale: 0.9,
                    duration: 0.5,
                    overwrite: true
                }),
                onEnterBack: batch => gsap.to(batch, {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: 'power3.out',
                    overwrite: true
                }),
                // visible when top of card hits 85% of viewport
                start: 'top 85%',
            });
        }, containerRef);

        return () => ctx.revert();
    }, [filter]);

    const filteredCakes = filter === 'All' ? cakes : cakes.filter(c => c.category === filter || filter === 'All');
    const categories = ['All', 'Vintage', 'Bento', 'K-Pop', 'Seasonal'];

    return (
        <section id="gallery" className="py-24 bg-brand-white relative" ref={containerRef}>

            {/* Decorative Background Blob for Gallery */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-brand-pink/5 to-transparent pointer-events-none" />

            <div className="container-custom relative z-10">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <span className="gallery-eyebrow text-brand-pink font-serif italic text-xl mb-4 block will-change-transform">Our Collections</span>
                    <h2 className="gallery-title text-4xl md:text-5xl text-brand-text mb-6 will-change-transform">Curated Cake Gallery</h2>
                    <p className="text-brand-text-light text-lg">
                        Explore our signature designs. From lunchbox cakes to tiered celebration masterpieces.
                    </p>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap gap-3 justify-center mt-10">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat
                                    ? 'bg-brand-pink text-white shadow-lg scale-105'
                                    : 'bg-white text-brand-text border border-gray-100 hover:border-brand-pink/50 hover:text-brand-pink'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Masonry Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px]">
                    {filteredCakes.map((cake, index) => (
                        <div
                            key={cake.id}
                            className={`cake-card group relative rounded-[2rem] overflow-hidden bg-white shadow-soft hover:shadow-xl transition-all duration-500 ${cake.span}`}
                        >
                            {/* Image Background */}
                            <div className="absolute inset-0 w-full h-full">
                                <img
                                    src={cake.image}
                                    alt={cake.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            {/* Floating Price Tag */}
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-text shadow-sm translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                                {cake.price}
                            </div>

                            {/* Content Overlay (Slide Up) */}
                            <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                <span className="text-brand-pink text-xs font-bold tracking-wider uppercase mb-1 block">
                                    {cake.category}
                                </span>
                                <h3 className="text-white text-2xl font-serif mb-2">{cake.name}</h3>
                                <p className="text-white/80 text-sm mb-4 line-clamp-2">
                                    {cake.description}
                                </p>

                                <a
                                    href={`https://wa.me/6281234567890?text=Hello, I want to order ${cake.name}`}
                                    className="inline-flex items-center gap-2 text-white font-medium border-b border-white/30 pb-1 hover:border-white transition-colors"
                                >
                                    Pesan Sekarang <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
