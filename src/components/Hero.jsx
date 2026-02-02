import React, { useRef } from 'react';
import { ArrowRight, Star, Heart } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // [NEW] Import ScrollTrigger
import heroDate from '../assets/hero_korean_cake.png';

// Register specific plugins
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const highlightRef = useRef(null);
    const imageRef = useRef(null);
    const bgRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // 1. Initial State Setups
        gsap.set(textRef.current.children, { y: 50, opacity: 0 });
        gsap.set('.hero-sticker', { scale: 0, opacity: 0 });
        gsap.set(highlightRef.current, { display: 'inline-block', transformOrigin: 'center center' });

        // 2. Background Entrance (Updated with Organic Blobs)
        tl.fromTo('.organic-blob',
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 0.8, duration: 2, ease: 'elastic.out(1, 0.7)', stagger: 0.2 } // Increased final opacity to 0.8
        )

        // Dynamic Morphing Animation (Liquid Effect)
        gsap.to('.organic-blob', {
            borderRadius: () => {
                return `${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}% / ${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}% ${gsap.utils.random(30, 70)}%`;
            },
            duration: 4,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            stagger: { amount: 2, from: 'random' }
        });

        // Rotate blobs slowly
        gsap.to('.organic-blob', {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: 'none',
            stagger: { amount: 5, from: 'random' }
        });

        // 3. Text Reveal
        tl.to(textRef.current.children, {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15
        }, "-=1.5")

            // 4. Image Reveal
            .fromTo(imageRef.current,
                { clipPath: 'inset(50% 50% 50% 50%)', scale: 1.1 },
                { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.2, ease: 'circ.out' },
                "-=0.8"
            )

            // 5. Floating Stickers Pop-in
            .to('.hero-sticker', {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: 'back.out(1.7)'
            }, "-=0.5");

        // Highlight Text Entrance
        gsap.from(highlightRef.current, {
            scale: 0.5,
            rotation: -10,
            duration: 1,
            ease: 'elastic.out(1, 0.5)',
            delay: 1
        });

        // Continuous Floating Animation for Stickers
        gsap.to('.hero-sticker', {
            y: 15,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            stagger: { each: 0.5, from: 'random' }
        });

        // [NEW] ScrollTrigger Parallax Effect
        // Move text and image at different speeds when scrolling
        gsap.to(textRef.current, {
            y: -100, // Move up slightly
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to(imageRef.current, {
            y: 50, // Move down slightly (creates depth against text moving up)
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5 // A bit more lag/smoothness
            }
        });

        // 7. Mouse Move Parallax Effect (Keep existing)
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 20;
            const yPos = (clientY / window.innerHeight - 0.5) * 20;

            gsap.to(imageRef.current, {
                x: xPos,
                y: yPos,
                duration: 1,
                ease: 'power2.out',
                overwrite: 'auto' // Prevent conflict with ScrollTrigger
            });

            gsap.to('.hero-sticker', {
                x: xPos * 1.5,
                y: yPos * 1.5,
                duration: 1.2,
                ease: 'power2.out'
            });

            gsap.to(highlightRef.current, {
                x: xPos * -0.8,
                y: yPos * -0.5,
                rotation: xPos * 0.5,
                duration: 0.8,
                ease: 'power2.out'
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative min-h-[90vh] flex items-center overflow-hidden py-16 bg-brand-white">

            {/* Dynamic Background: Organic Blobs */}
            <div ref={bgRef} className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Blob 1: Pink (Top Right) */}
                <div className="organic-blob absolute -top-[10%] -right-[5%] w-[600px] h-[600px] bg-gradient-to-br from-brand-pink to-transparent blur-3xl opacity-80"
                    style={{ borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' }} />

                {/* Blob 2: Cream/Yellow (Bottom Left) */}
                <div className="organic-blob absolute top-[20%] -left-[10%] w-[500px] h-[500px] bg-gradient-to-tr from-[#FFEB3B]/40 to-transparent blur-3xl opacity-80"
                    style={{ borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' }} />

                {/* Blob 3: Peach (Centerish) */}
                <div className="organic-blob absolute top-[40%] right-[30%] w-[300px] h-[300px] bg-gradient-to-r from-brand-peach to-transparent blur-2xl opacity-60"
                    style={{ borderRadius: '70% 30% 50% 50% / 30% 50% 70% 50%' }} />
            </div>

            <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center">

                {/* Left: Text Content */}
                <div ref={textRef} className="text-center lg:text-left order-2 lg:order-1">
                    <div className="inline-block px-4 py-2 rounded-full bg-brand-cream border border-brand-pink/20 mb-6">
                        <span className="text-brand-text text-sm font-medium tracking-wide uppercase">
                            Original Korean Cake Design
                        </span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl mb-8 text-brand-text">
                        Custom Cakes for <br />
                        <span ref={highlightRef} className="text-brand-pink italic font-serif relative z-10">Sweetest</span> Moments
                    </h1>

                    <p className="text-lg lg:text-xl text-brand-text-light mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        Handcrafted in BSD. Specializing in cute bento cakes, vintage designs, and aesthetic birthday cakes that taste as good as they look.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a href="https://wa.me/6281234567890" className="btn btn-primary group">
                            Order on WhatsApp
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#gallery" className="btn btn-secondary">
                            View Gallery
                        </a>
                    </div>

                    <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-sm text-brand-text-light">
                        <div className="flex items-center gap-2">
                            <div className="flex text-yellow-400">
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                            </div>
                            <span>4.9/5 Reviews</span>
                        </div>
                        <span className="w-1 h-1 bg-brand-text-light rounded-full" />
                        <div>1.2k+ Happy Customers</div>
                    </div>
                </div>

                {/* Right: Visuals */}
                <div className="relative order-1 lg:order-2 h-[500px] flex items-center justify-center">
                    {/* Main Image Container */}
                    <div ref={imageRef} className="relative w-full max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500">
                        <img
                            src={heroDate}
                            alt="Signature Korean Cake"
                            className="w-full h-full object-cover"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>

                    {/* Floating Stickers (Absolute) */}
                    <div className="hero-sticker absolute top-10 right-10 bg-white p-4 rounded-2xl shadow-xl rotate-12 z-20">
                        <Heart className="w-8 h-8 text-brand-pink fill-current" />
                    </div>

                    <div className="hero-sticker absolute bottom-20 left-0 bg-brand-cream/90 backdrop-blur-md px-6 py-3 rounded-xl shadow-lg -rotate-6 z-20 border border-white/50">
                        <span className="text-brand-text font-serif italic text-lg">"Too cute to eat!"</span>
                    </div>

                    <div className="hero-sticker absolute top-1/2 -right-8 w-16 h-16 bg-brand-pink rounded-full flex items-center justify-center shadow-lg z-10">
                        <span className="text-white font-bold text-xl">BSD</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
