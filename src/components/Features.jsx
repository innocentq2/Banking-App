import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Bitcoin, CreditCard, PieChart } from 'lucide-react';

const Features = () => {
    const features = [
        {
            title: "Instant Transfers",
            description: "Send money to anyone, anywhere, instantly with zero fees.",
            icon: <Zap size={32} className="text-neon-lime" />,
            colSpan: "md:col-span-2",
            bg: "bg-gradient-to-br from-white/5 to-white/0"
        },
        {
            title: "Bank-Grade Security",
            description: "Your funds are protected by end-to-end encryption.",
            icon: <Shield size={32} className="text-neon-purple" />,
            colSpan: "md:col-span-1",
            bg: "bg-deep-black border border-white/10"
        },
        {
            title: "Global Spending",
            description: "Spend abroad with real exchange rates and no markups.",
            icon: <Globe size={32} className="text-blue-400" />,
            colSpan: "md:col-span-1",
            bg: "bg-deep-black border border-white/10"
        },
        {
            title: "Crypto Integration",
            description: "Buy, sell, and hold popular cryptocurrencies directly within the app.",
            icon: <Bitcoin size={32} className="text-orange-500" />,
            colSpan: "md:col-span-2",
            bg: "bg-gradient-to-bl from-white/5 to-white/0"
        }
    ];

    return (
        <section id="features" className="py-20 px-6 relative">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Everything you need to <br />
                        <span className="text-neon-lime">Master Your Money</span>
                    </h2>
                    <p className="text-gray-400 max-w-lg mx-auto">
                        Powerful features designed for the modern economy. Controlled entirely from your smartphone.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className={`${feature.colSpan} ${feature.bg} p-8 rounded-3xl border border-white/10 backdrop-blur-sm relative overflow-hidden group`}
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-500">
                                {feature.icon}
                            </div>

                            <div className="relative z-10 h-full flex flex-col justify-end">
                                <div className="mb-4 p-3 bg-white/5 rounded-2xl w-fit backdrop-blur-md border border-white/10">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-gray-400">{feature.description}</p>
                            </div>

                            {/* Hover Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-neon-lime/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
