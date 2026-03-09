"use client"

import { ROOMS } from "@/data/hotel"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function RoomPreview() {
    return (
        <section className="bg-background py-16 lg:py-24">
            <div className="container mx-auto px-0 lg:px-8">
                <div className="mb-10 px-6 lg:px-0 flex items-end justify-between">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-accent mb-3">Our Accommodation</p>
                        <h2 className="font-display text-[32px] lg:text-[44px] leading-tight text-primary">
                            Stay in Comfort
                        </h2>
                    </div>
                    <Link href="/rooms" className="hidden lg:flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors">
                        View All Rooms <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Mobile Swipe Carousel / Desktop Grid */}
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 pb-8 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0 scrollbar-hide">
                    {ROOMS.map((room) => (
                        <motion.div
                            key={room.id}
                            whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(31,41,55,0.14)" }}
                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                            className="w-[85vw] flex-shrink-0 snap-center lg:w-auto bg-surface rounded shadow-card flex border border-transparent hover:border-accent/30 transition-colors flex-col"
                        >
                            <div className="aspect-video w-full overflow-hidden rounded-t relative">
                                <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="font-display text-[22px] font-medium text-primary mb-2">{room.name}</h3>

                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {room.amenities.slice(0, 4).map(amenity => (
                                        <span key={amenity} className="bg-accent-light text-primary text-[10px] font-medium px-2 py-1 rounded-full whitespace-nowrap">
                                            {amenity}
                                        </span>
                                    ))}
                                    {room.amenities.length > 4 && (
                                        <span className="bg-surface border border-border-warm text-text-muted text-[10px] font-medium px-2 py-1 rounded-full">
                                            +{room.amenities.length - 4} more
                                        </span>
                                    )}
                                </div>

                                <div className="mt-auto pt-4 border-t border-border-warm flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[11px] text-text-muted uppercase tracking-wider">From</span>
                                        <span className="text-accent font-semibold text-lg">
                                            {room.price ? `₹${room.price}` : room.priceNote} <span className="text-sm font-normal text-text-muted">/ night</span>
                                        </span>
                                    </div>
                                    <Link href={`/booking?room=${room.id}`} className="bg-accent text-primary rounded px-5 py-2.5 text-sm font-semibold hover:bg-accent-hover transition-colors shimmer_on_hover">
                                        Book
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 px-6 lg:hidden">
                    <Link href="/rooms" className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-accent py-3.5 font-semibold text-accent transition-colors hover:bg-accent-light">
                        View All Rooms <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
