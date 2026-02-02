import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Menu', href: '#menu' }, // [NEW] Link to Menu Section
        { name: 'Gallery', href: '#gallery' },
        { name: 'Visit Us', href: '#visit' },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-brand-white/90 backdrop-blur-md border-b border-gray-100">
            <div className="container-custom flex justify-between items-center h-20">
                {/* Logo */}
                <div className="font-heading text-2xl font-bold text-brand-text">
                    Sugar Bloom Atelier
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-brand-text hover:text-brand-pink font-medium transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a href="#order" className="btn btn-primary flex items-center gap-2">
                        <ShoppingBag size={18} /> Order Now
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-brand-text"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 p-4 flex flex-col gap-4 shadow-lg animate-fade-in-down">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-brand-text font-medium py-2 px-4 hover:bg-brand-cream/50 rounded-lg"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a href="#order" className="btn btn-primary w-full justify-center flex items-center gap-2">
                        <ShoppingBag size={18} /> Order Now
                    </a>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
