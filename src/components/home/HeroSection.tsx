"use client"

import React from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HeroSection() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 1000], [0, 300]);

    return (
        <section className="relative min-h-screen flex items-end pb-24 md:pb-32 pt-40 px-6 lg:px-12 w-full overflow-hidden bg-primary">

            {/* Immersive Background Image (Full screen) with Parallax */}
            <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2940&q=80"
                    alt="Hotel Sagun Jaipur"
                    fill
                    priority
                    className="object-cover object-center animate-[zoom_20s_ease-out_forwards]"
                />
                {/* Clean dark gradient from bottom and left, clear in center */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent pointer-events-none" />
            </motion.div>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-12 lg:gap-16">

                {/* Left-Aligned Typography Block */}
                <motion.div
                    variants={{
                        initial: { opacity: 0 },
                        animate: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
                    }}
                    initial="initial"
                    animate="animate"
                    className="flex flex-col gap-6 max-w-3xl"
                >
                    <motion.span
                        variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } } }}
                        className="flex items-center gap-4"
                    >
                        <span className="w-12 h-[1px] bg-accent" />
                        <span className="text-accent text-xs md:text-sm font-semibold tracking-[0.4em] uppercase font-sans">
                            A-4 Fatehsingh Market · Jaipur
                        </span>
                    </motion.span>

                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-[5.5rem] font-display text-surface leading-[1.05] drop-shadow-2xl text-balance"
                    >
                        {"Luxury Heritage Hotel in Jaipur".split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                className="inline-block mr-[0.25em]"
                                variants={{
                                    initial: { opacity: 0, y: 40 },
                                    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
                                }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </motion.h1>

                    <motion.div
                        variants={{ initial: { opacity: 0, scaleX: 0 }, animate: { opacity: 1, scaleX: 1, transition: { duration: 0.8, delay: 0.4 } } }}
                        className="mt-2 mb-2 h-px w-16 bg-accent origin-left"
                    />

                    <motion.p
                        variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } } }}
                        className="text-surface/90 font-sans text-lg md:text-xl lg:text-2xl max-w-2xl leading-relaxed text-balance"
                    >
                        Experience a premium heritage stay near Jaipur Railway Station. Ranked among the best hotels in the Pink City with free parking and complimentary breakfast.
                    </motion.p>

                    <motion.div
                        variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } } }}
                        className="flex flex-wrap gap-3 mt-4"
                    >
                        {['🚂 50m Station', '🍳 Breakfast Included', '🅿️ Free Parking', '📶 Free Wi-Fi'].map((chip, i) => (
                            <span key={i} className="bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 text-cream text-[10px] sm:text-xs font-bold tracking-widest uppercase hover:bg-white/20 transition-all">
                                {chip}
                            </span>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Structured Booking Filter Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="w-full"
                >
                    <BookingWidget />
                </motion.div>

            </div>
        </section>
    );
}

export function BookingWidget() {
    return (
        <div className="w-full bg-surface shadow-2xl rounded-sm p-2 flex flex-col lg:flex-row gap-2 relative z-50">

            {/* Filtering Grid */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">

                {/* Check-in */}
                <div className="bg-background/40 hover:bg-background transition-colors flex flex-col gap-1 px-5 pt-3 pb-3 rounded-[2px] cursor-pointer group relative border border-transparent hover:border-border-warm">
                    <label className="text-text-muted text-[10px] font-bold tracking-widest uppercase font-sans group-hover:text-accent transition-colors flex items-center gap-2">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        Check-In
                    </label>
                    <input
                        type="date"
                        className="bg-transparent border-none text-primary font-display text-lg md:text-xl focus:outline-none focus:ring-0 cursor-pointer appearance-none p-0 mt-0.5"
                        defaultValue={new Date().toISOString().split('T')[0]}
                    />
                </div>

                {/* Check-out */}
                <div className="bg-background/40 hover:bg-background transition-colors flex flex-col gap-1 px-5 pt-3 pb-3 rounded-[2px] cursor-pointer group relative border border-transparent hover:border-border-warm">
                    <label className="text-text-muted text-[10px] font-bold tracking-widest uppercase font-sans group-hover:text-accent transition-colors flex items-center gap-2">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        Check-Out
                    </label>
                    <input
                        type="date"
                        className="bg-transparent border-none text-primary font-display text-lg md:text-xl focus:outline-none focus:ring-0 cursor-pointer appearance-none p-0 mt-0.5"
                        defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                    />
                </div>

                {/* Capacity */}
                <div className="bg-background/40 hover:bg-background transition-colors flex flex-col gap-1 px-5 pt-3 pb-3 rounded-[2px] cursor-pointer group relative border border-transparent hover:border-border-warm">
                    <label className="text-text-muted text-[10px] font-bold tracking-widest uppercase font-sans group-hover:text-accent transition-colors flex items-center gap-2">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        Guests
                    </label>
                    <select className="bg-transparent border-none text-primary font-display text-lg md:text-xl focus:outline-none focus:ring-0 cursor-pointer appearance-none outline-none w-full p-0 mt-0.5 pr-6" defaultValue="2">
                        <option value="1">1 Adult</option>
                        <option value="2">2 Adults, 1 Room</option>
                        <option value="family">Family (2+2)</option>
                        <option value="group">Large Group</option>
                    </select>
                    <div className="absolute right-4 bottom-4 pointer-events-none text-accent">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>

                {/* Price Filter */}
                <div className="bg-background/40 hover:bg-background transition-colors flex flex-col gap-1 px-5 pt-3 pb-3 rounded-[2px] cursor-pointer group relative border border-transparent hover:border-border-warm">
                    <label className="text-text-muted text-[10px] font-bold tracking-widest uppercase font-sans group-hover:text-accent transition-colors flex items-center gap-2">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Max Price
                    </label>
                    <select className="bg-transparent border-none text-primary font-display text-lg md:text-xl focus:outline-none focus:ring-0 cursor-pointer appearance-none outline-none w-full p-0 mt-0.5 pr-6" defaultValue="any">
                        <option value="any">No Preference</option>
                        <option value="250">Under $250 / Night</option>
                        <option value="500">Under $500 / Night</option>
                        <option value="1000">Under $1,000 / Night</option>
                        <option value="unlimited">Luxury Suites Only</option>
                    </select>
                    <div className="absolute right-4 bottom-4 pointer-events-none text-accent">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>

            </div>

            {/* Action Button */}
            <button
                className="w-full lg:w-[220px] px-8 py-5 rounded-[2px] bg-accent text-white text-[13px] font-bold tracking-[0.2em] font-sans uppercase transition-all duration-300 hover:bg-primary hover:shadow-glow flex items-center justify-center gap-3 group"
                onClick={(e) => {
                    e.preventDefault();
                    window.location.href = '/booking';
                }}
            >
                Search
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>

        </div>
    );
}