import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Smartphone } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-neon-lime/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-neon-purple/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Content */}
                <div className="text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                            <span className="text-neon-lime text-xs font-bold tracking-wider uppercase">Future of Finance</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                            Banking for the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-lime to-green-400">Next Gen</span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-lg mx-auto lg:mx-0">
                            Experience the future of finance with zero fees, instant transfers, and seamless crypto integration.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto px-8 py-4 bg-neon-lime text-black font-bold rounded-xl flex items-center justify-center gap-2"
                            >
                                Open Account <ArrowRight size={20} />
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/10"
                            >
                                <Smartphone size={20} /> Download App
                            </motion.button>
                        </div>
                    </motion.div>

                    <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-gray-500 text-sm font-medium">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div> 24/7 Support
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div> FDIC Insured
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div> No Hidden Fees
                        </div>
                    </div>
                </div>

                {/* Visuals / 3D Card */}
                <div className="relative h-[600px] hidden lg:block">
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-10 right-10 z-20"
                    >
                        {/* Abstract Credit Card */}
                        <div className="w-96 h-60 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-6 relative shadow-2xl skew-y-3 skew-x-3 transition-transform hover:skew-y-0 hover:skew-x-0 duration-500">
                            <div className="flex justify-between items-start mb-12">
                                <div className="text-2xl font-bold italic">GenZ</div>
                                <div className="w-12 h-8 bg-yellow-400/80 rounded-md"></div>
                            </div>
                            <div className="text-lg font-mono tracking-widest mb-4">**** **** **** 4589</div>
                            <div className="flex justify-between items-end">
                                <div>
                                    <div className="text-xs text-gray-400">Card Holder</div>
                                    <div className="font-bold">ALEX ROGERS</div>
                                </div>
                                <div className="text-xs text-gray-400">EXP 12/28</div>
                            </div>

                            {/* Glossy sheen */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-3xl"></div>
                        </div>
                    </motion.div>

                    {/* Floating elements behind */}
                    <motion.div
                        animate={{ y: [0, 30, 0], rotate: [0, 10, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute top-1/2 left-20 w-32 h-32 bg-neon-purple rounded-full blur-[60px] opacity-40"
                    />
                    <motion.div
                        animate={{ y: [0, -40, 0], rotate: [0, -5, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        className="absolute bottom-20 right-40 w-40 h-40 bg-neon-lime rounded-full blur-[50px] opacity-30"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
