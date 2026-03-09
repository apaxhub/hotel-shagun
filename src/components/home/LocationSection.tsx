"use client"

import { motion } from "framer-motion"
import { Train, Building2, MapPin, Navigation } from "lucide-react"

export function LocationSection() {
    const distances = [
        { icon: Train, name: "Jaipur Railway Station", dist: "0.3 km", time: "5 min walk" },
        { icon: Building2, name: "City Centre Jaipur", dist: "2.6 km", time: "10 min walk" },
        { icon: MapPin, name: "Albert Hall State Museum", dist: "3.1 km", time: "10 min drive" },
        { icon: MapPin, name: "Hawa Mahal", dist: "3.6 km", time: "13 min drive" },
    ]

    return (
        <section id="location" className="bg-surface py-16 lg:py-24">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">

                    <div className="mb-12 lg:mb-0">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-accent mb-3">Prime Location</p>
                        <h2 className="font-display text-[32px] lg:text-[44px] leading-tight text-primary mb-6">
                            In the Heart of<br />the Pink City
                        </h2>
                        <div className="w-16 h-px bg-accent mb-8" />

                        <p className="text-text-muted mb-10 leading-relaxed text-lg">
                            Located just 50 meters from the nearest station entrance, Hotel Sagun offers unparalleled convenience for travelers arriving by train or exploring Jaipur's rich heritage.
                        </p>

                        <div className="space-y-6">
                            {distances.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-4"
                                >
                                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 text-accent">
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-primary text-base">{item.name}</h4>
                                        <p className="text-sm text-text-muted flex items-center gap-2">
                                            {item.dist} <span className="w-1 h-1 rounded-full bg-border-warm" /> {item.time}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <a
                            href="https://maps.google.com/?q=Hotel+Sagun+Jaipur"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-10 inline-flex items-center gap-2 border-2 border-accent text-accent px-6 py-3 rounded-lg font-semibold hover:bg-accent-light transition-all"
                        >
                            Get Directions <Navigation className="w-4 h-4" />
                        </a>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="rounded-[2px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-square relative bg-accent/5"
                    >
                        <iframe
                            src="https://maps.google.com/maps?q=Hotel+Sagun+Jaipur,+A-4+Fatehsingh+Market&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Hotel Sagun Map"
                            className="absolute inset-0 grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                        />
                        {/* Gradient overlay to match theme */}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-6 text-cream pointer-events-none">
                            <p className="text-sm font-bold tracking-widest uppercase">Hotel Sagun</p>
                            <p className="text-xs opacity-80 mt-1">A-4 Fatehsingh Market, Jaipur</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
