"use client"

import { AMENITIES } from "@/data/hotel"
import { motion } from "framer-motion"

export function AmenitiesSection() {
    const topAmenities = AMENITIES.slice(0, 8) // Show top 8 on home page

    return (
        <section id="amenities" className="bg-primary py-16 lg:py-24 overflow-visible">
            <div className="container mx-auto px-0 lg:px-8">
                <div className="mb-10 px-6 lg:px-0 text-center">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-accent mb-3">Hotel Features</p>
                    <h2 className="font-display text-[32px] lg:text-[44px] leading-tight text-cream">
                        Everything You Need
                    </h2>
                    <div className="w-12 h-px bg-accent mx-auto mt-6" />
                </div>

                {/* Mobile Scroll Strip / Desktop Grid */}
                <div className="flex flex-wrap overflow-visible snap-x snap-mandatory gap-6 px-6 pb-6 lg:grid lg:grid-cols-4 lg:gap-8 lg:px-0 lg:pb-0 scrollbar-hide">
                    {topAmenities.map((amenity, i) => {
                        const Icon = amenity.icon
                        return (
                            <motion.div
                                key={amenity.key}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="flex-shrink-0 w-32 lg:w-auto snap-center flex flex-col items-center text-center group cursor-default"
                            >
                                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:bg-accent/10 group-hover:border-accent/30 transition-colors">
                                    <Icon className="w-8 h-8 text-accent transition-transform group-hover:scale-110 duration-300" />
                                </div>
                                <h3 className="text-cream text-sm font-medium mb-1">{amenity.label}</h3>
                                <p className="text-cream/60 text-[11px] leading-tight px-2">{amenity.detail}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
