import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = ['Features', 'Cards', 'Testimonials', 'FAQ'];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
            <div className="relative bg-surface backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl shadow-2xl">

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-neon-lime rounded-full flex items-center justify-center">
                        <span className="text-black font-bold text-lg">G</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">GenZ<span className="text-neon-lime">Bank</span></span>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-sm font-medium text-gray-300 hover:text-neon-lime transition-colors"
                        >
                            {link}
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden md:flex items-center gap-4">
                    <button className="text-sm font-medium hover:text-white text-gray-300 transition-colors">
                        Log In
                    </button>
                    <button className="bg-neon-lime text-black px-5 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2">
                        Get Started <ArrowRight size={16} />
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-24 left-4 right-4 bg-[#111] border border-white/10 rounded-2xl p-6 flex flex-col gap-4 md:hidden shadow-xl"
                >
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-lg font-medium text-gray-300 hover:text-neon-lime"
                            onClick={() => setIsOpen(false)}
                        >
                            {link}
                        </a>
                    ))}
                    <div className="h-px bg-white/10 my-2"></div>
                    <button className="w-full text-left text-lg font-medium text-gray-300 hover:text-white">Log In</button>
                    <button className="w-full bg-neon-lime text-black py-3 rounded-xl font-bold hover:bg-lime-400">Get Started</button>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
