import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Instagram, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="py-20 px-6 bg-deep-black border-t border-white/5 relative overflow-hidden">
            {/* Large background text */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none select-none opacity-5 pointer-events-none">
                <h1 className="text-[20vw] font-bold text-center translate-y-1/3">GEN Z</h1>
            </div>

            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-neon-lime rounded-full flex items-center justify-center">
                                <span className="text-black font-bold text-lg">G</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight">GenZ<span className="text-neon-lime">Bank</span></span>
                        </div>
                        <p className="text-gray-400 max-w-sm mb-6">
                            The bank built for the digital generation. Fast, secure, and always on your side.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-lime hover:text-black transition-colors">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-lg">Company</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-neon-lime transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Press</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Partners</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-lg">Legal</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>&copy; 2025 Gen Z Bank. All rights reserved.</p>
                    <p>Designed for the future.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
