"use client"

import { ROOMS } from "@/data/hotel"
import { Footer } from "@/components/home/Footer"
import { ChevronRight, BedDouble, Users, Info, Clock } from "lucide-react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"

export default function RoomsContent() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 150]);

    return (
        <div className="flex flex-col w-full min-h-screen">

            {/* Page Hero */}
            <div className="relative h-[55vh] lg:h-[65vh] w-full flex items-center justify-center bg-primary overflow-hidden">
                <motion.div style={{ y: y1 }} className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2400&auto=format&fit=crop"
                        alt="Hotel room hero"
                        className="w-full h-full object-cover scale-110"
                    />
                    <div className="absolute inset-0 bg-primary/40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={{
                        hidden: { opacity: 0 },
                        show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
                    }}
                    className="relative z-10 text-center px-6 mt-16"
                >
                    <motion.div
                        variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                        className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent mb-6"
                    >
                        <Link href="/" className="hover:text-cream transition-colors">Home</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-cream">Rooms</span>
                    </motion.div>
                    <motion.h1
                        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
                        className="font-display text-[48px] lg:text-[72px] text-surface leading-tight drop-shadow-lg"
                    >
                        Our Heritage Rooms
                    </motion.h1>
                    <motion.div
                        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay: 0.5 } } }}
                        className="w-24 h-[1px] bg-accent mx-auto mt-6"
                    />
                </motion.div>
            </div>

            {/* Sticky Availability Bar (Desktop only) */}
            <div className="hidden lg:block sticky top-[72px] z-30 bg-surface py-4 px-8 border-b border-border-warm shadow-sm">
                <form action="/booking" className="container mx-auto max-w-5xl flex items-end gap-4">
                    <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Check-in</label>
                        <input type="date" name="checkin" className="w-full rounded-[2px] border border-border-warm bg-background px-4 py-2 text-sm text-primary focus:outline-none focus:border-accent cursor-pointer" defaultValue={new Date().toISOString().split('T')[0]} required />
                    </div>
                    <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Check-out</label>
                        <input type="date" name="checkout" className="w-full rounded-[2px] border border-border-warm bg-background px-4 py-2 text-sm text-primary focus:outline-none focus:border-accent cursor-pointer" defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]} required />
                    </div>
                    <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Adults</label>
                        <select name="adults" className="w-full rounded-[2px] border border-border-warm bg-background px-4 py-2 text-sm text-primary focus:outline-none focus:border-accent cursor-pointer" defaultValue="2">
                            <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option>
                        </select>
                    </div>
                    <div className="flex-1 space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Children</label>
                        <select name="children" className="w-full rounded-[2px] border border-border-warm bg-background px-4 py-2 text-sm text-primary focus:outline-none focus:border-accent cursor-pointer" defaultValue="0">
                            <option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3</option>
                        </select>
                    </div>
                    <button type="submit" className="bg-accent text-white px-8 py-2.5 rounded-[2px] font-bold tracking-widest uppercase text-xs hover:bg-primary transition-all duration-300 h-[38px] shadow-sm">
                        Search
                    </button>
                </form>
            </div>

            <div className="container mx-auto px-6 lg:px-8 py-20 lg:py-32 max-w-6xl">
                <div className="space-y-24 lg:space-y-40">
                    {ROOMS.map((room, idx) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 w-full group items-center`}
                        >
                            {/* Image side */}
                            <div className="w-full lg:w-1/2">
                                <div className="aspect-[4/3] rounded-[2px] overflow-hidden relative shadow-2xl">
                                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                                    <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105" />
                                </div>
                            </div>

                            {/* Details side */}
                            <div className="w-full lg:w-1/2 flex flex-col justify-center">
                                <motion.div
                                    initial={{ opacity: 0, x: idx % 2 !== 0 ? 20 : -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="flex items-center gap-4 mb-4 text-xs font-bold uppercase tracking-widest text-text-muted"
                                >
                                    <span className="flex items-center gap-2"><BedDouble className="w-4 h-4 text-accent" /> {room.beds}</span>
                                    <span className="w-1 h-1 rounded-full bg-border-warm" />
                                    <span className="flex items-center gap-2"><Users className="w-4 h-4 text-accent" /> Up to {room.occupancy}</span>
                                </motion.div>

                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    className="font-display text-[36px] lg:text-[48px] text-primary leading-[1.1] mb-6"
                                >
                                    {room.name}
                                </motion.h2>

                                <motion.div
                                    initial={{ opacity: 0, scaleX: 0 }}
                                    whileInView={{ opacity: 1, scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                    className="w-12 h-px bg-accent mb-6 origin-left"
                                />

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.4 }}
                                    className="text-text-muted mb-8 leading-relaxed text-lg lg:text-xl text-balance"
                                >
                                    Experience ultimate comfort in this spacious room featuring modern amenities and elegant decor perfectly suited for your stay in Jaipur.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.5 }}
                                    className="flex flex-wrap gap-2 mb-10"
                                >
                                    {room.amenities.map((amenity: string) => (
                                        <span key={amenity} className="bg-background border border-border-warm text-primary text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-[2px] whitespace-nowrap">
                                            {amenity}
                                        </span>
                                    ))}
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.6 }}
                                    className="pt-8 border-t border-border-warm flex flex-col sm:flex-row sm:items-end justify-between gap-6"
                                >
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted block mb-2">From</span>
                                        <span className="text-primary font-display text-4xl">
                                            {room.price ? `₹${room.price}` : room.priceNote}
                                        </span>
                                        <span className="text-sm text-text-muted ml-2">/ night</span>
                                        {room.note && (
                                            <span className="block text-xs text-accent mt-2 font-medium">
                                                * {room.note}
                                            </span>
                                        )}
                                    </div>

                                    <div className="w-full sm:w-auto">
                                        <Link href={`/booking?room=${room.id}`} className="block w-full sm:w-auto text-center bg-accent text-white rounded-[2px] px-10 py-3.5 font-bold tracking-[0.1em] text-xs uppercase hover:bg-primary transition-all duration-300 shadow-md">
                                            Book Now
                                        </Link>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Policies Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mt-32 pt-20 border-t border-border-warm"
                >
                    <div className="text-center mb-16">
                        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-accent mb-4">Good to Know</p>
                        <h2 className="font-display text-[36px] lg:text-[48px] text-primary mb-6">Hotel Policies</h2>
                        <div className="w-16 h-px bg-accent mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="bg-surface border border-border-warm rounded-[2px] p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="font-display text-2xl text-primary mb-6 flex items-center gap-3">
                                <Clock className="w-6 h-6 text-accent" /> Check-in & Check-out
                            </h3>
                            <ul className="space-y-4 text-base text-text-muted">
                                <li className="flex justify-between border-b border-border-warm pb-3"><span>Check-in</span> <span className="font-bold text-primary">1:00 PM</span></li>
                                <li className="flex justify-between border-b border-border-warm pb-3"><span>Check-out</span> <span className="font-bold text-primary">11:00 AM</span></li>
                                <li className="flex justify-between border-b border-border-warm pb-3"><span>Early Check-in</span> <span className="font-bold text-primary">₹300 (Subject to availability)</span></li>
                            </ul>
                        </div>

                        <div className="bg-surface border border-border-warm rounded-[2px] p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="font-display text-2xl text-primary mb-6 flex items-center gap-3">
                                <Info className="w-6 h-6 text-accent" /> Additional Information
                            </h3>
                            <ul className="space-y-4 text-base text-text-muted list-disc pl-5">
                                <li>Children up to 5 years stay <strong className="text-primary font-bold">FREE</strong>.</li>
                                <li>Ages 6-17: ₹400 per person/night.</li>
                                <li>Valid Gov. Photo ID (Passport/Aadhaar) required.</li>
                                <li>Local/city residents rights of admission reserved.</li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </div>
    )
}
