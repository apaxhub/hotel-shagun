"use client"

import { useState, FormEvent, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { ROOMS } from "@/data/hotel"
import { motion } from "framer-motion"
import { CheckCircle, MessageCircle, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { Footer } from "@/components/home/Footer"

function BookingForm() {
    const searchParams = useSearchParams()
    const initialRoom = searchParams.get("room") || "No Preference"

    const [isSuccess, setIsSuccess] = useState(false)
    const [refNumber, setRefNumber] = useState("")

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        // Simulated form submission
        setRefNumber(Math.floor(100000 + Math.random() * 900000).toString())
        setIsSuccess(true)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    if (isSuccess) {
        return (
            <div className="flex flex-col w-full min-h-screen">
                <div className="flex-1 flex items-center justify-center py-20 bg-background">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-surface p-10 lg:p-16 rounded-2xl shadow-card text-center max-w-lg w-full mx-4"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.2, 1] }}
                            transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.1 }}
                            className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent"
                        >
                            <CheckCircle className="w-10 h-10" />
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="font-display text-[36px] text-primary mb-4"
                        >
                            Enquiry Received!
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-text-muted mb-6 text-lg"
                        >
                            Thank you for choosing Hotel Sagun. We'll contact you within 2 hours on your phone or email to confirm your booking.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-8"
                        >
                            <p className="text-sm text-text-muted uppercase tracking-wider mb-1">Booking Reference</p>
                            <p className="font-mono text-xl font-bold text-accent">#{refNumber}</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                        >
                            <Link href="/" className="inline-block bg-accent text-primary rounded-lg px-8 py-3.5 font-semibold hover:bg-accent-hover transition-colors shadow-md">
                                Back to Home
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="flex flex-col w-full min-h-screen bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16 pt-[100px] lg:pt-[120px]">
                {/* Header content... */}
                <div className="mb-8 lg:mb-12">
                    <Link href="/" className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors mb-4 inline-block">← Back to Home</Link>
                    <h1 className="font-display text-[36px] lg:text-[48px] leading-tight text-primary">Reserve Your Room</h1>
                    <p className="text-text-muted mt-2 text-lg">Send us an enquiry and we will confirm the best available rate for you.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 relative">

                    {/* Form Side (60%) */}
                    <div className="w-full lg:w-[60%]">
                        <div className="bg-surface rounded-2xl shadow-card p-6 lg:p-10 border border-border-warm/50">
                            <form onSubmit={handleSubmit} className="space-y-6">

                                <div className="space-y-6">
                                    <h3 className="font-display text-2xl text-primary border-b border-border-warm pb-3">Guest Details</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Full Name *</label>
                                            <input type="text" placeholder="Your full name" required className="w-full h-12 rounded-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Email Address *</label>
                                                <input type="email" placeholder="you@example.com" required className="w-full h-12 rounded-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" />
                                            </div>
                                            <div>
                                                <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Phone Number *</label>
                                                <div className="flex">
                                                    <span className="flex items-center justify-center bg-surface border border-r-0 border-border-warm rounded-l-md px-3 text-text-muted text-sm border-r">+91</span>
                                                    <input type="tel" placeholder="Mobile number" required className="flex-1 h-12 rounded-r-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6 pt-4">
                                    <h3 className="font-display text-2xl text-primary border-b border-border-warm pb-3">Stay Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Check-in Date *</label>
                                            <input type="date" required className="w-full h-12 rounded-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" />
                                        </div>
                                        <div>
                                            <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Check-out Date *</label>
                                            <input type="date" required className="w-full h-12 rounded-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Adults</label>
                                            <select className="w-full h-12 rounded-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" defaultValue="2">
                                                <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option>
                                            </select>
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-end mb-1.5">
                                                <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted">Children</label>
                                                <span className="text-[10px] text-accent font-medium">Under 5 free</span>
                                            </div>
                                            <select className="w-full h-12 rounded-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" defaultValue="0">
                                                <option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Room Type</label>
                                        <select className="w-full h-12 rounded-md border border-border-warm bg-surface px-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all" defaultValue={initialRoom}>
                                            <option value="No Preference">No Preference</option>
                                            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name} {r.price ? `(from ₹${r.price})` : ""}</option>)}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted mb-1.5 block">Special Requests (Optional)</label>
                                        <textarea rows={3} placeholder="Late check-in, ground floor room, etc." className="w-full rounded-md border border-border-warm bg-surface p-4 text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all resize-none"></textarea>
                                    </div>
                                </div>

                                <div className="pt-6">
                                    <button type="submit" className="w-full bg-accent text-primary font-semibold py-4 rounded-lg text-lg hover:bg-accent-hover transition-all shimmer_on_hover shadow-md relative z-10 hidden lg:block">
                                        Confirm Enquiry
                                    </button>
                                    {/* Mobile pinned CTA */}
                                    <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface border-t border-border-warm shadow-[0_-10px_40px_rgba(0,0,0,0.1)] lg:hidden z-50">
                                        <button type="submit" className="w-full bg-accent text-primary font-semibold py-3.5 rounded-lg text-lg active:scale-[0.98] transition-all">
                                            Confirm Enquiry
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>

                        <div className="mt-8 flex flex-col sm:flex-row gap-4 mb-24 lg:mb-0">
                            <a href="https://wa.me/919876543210" className="flex-1 flex items-center justify-center gap-2 border-2 border-accent text-accent hover:bg-accent-light px-6 py-3 rounded-lg font-semibold transition-all">
                                <MessageCircle className="w-5 h-5" /> WhatsApp Us
                            </a>
                            <a href="tel:+919876543210" className="flex-1 flex items-center justify-center gap-2 border-2 border-accent text-accent hover:bg-accent-light px-6 py-3 rounded-lg font-semibold transition-all">
                                <Phone className="w-5 h-5" /> Call Directly
                            </a>
                        </div>
                    </div>

                    {/* Summary Side (40%) */}
                    <div className="hidden lg:block lg:w-[40%]">
                        <div className="sticky top-24 bg-surface rounded-2xl shadow-card p-8 border border-border-warm/50">
                            <h3 className="font-display text-[26px] text-primary mb-6">Your Stay</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center py-3 border-b border-border-warm">
                                    <span className="text-text-muted">Check-in</span>
                                    <span className="font-medium text-primary">1:00 PM</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-border-warm">
                                    <span className="text-text-muted">Check-out</span>
                                    <span className="font-medium text-primary">11:00 AM</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-border-warm">
                                    <span className="text-text-muted">Cancellation</span>
                                    <span className="font-medium text-[#00AF87]">Free on select rates</span>
                                </div>
                            </div>

                            <div className="bg-background rounded-xl p-5 mb-6">
                                <h4 className="font-medium text-primary flex items-center gap-2 mb-2"><MapPin className="w-4 h-4 text-accent" /> Hotel Sagun</h4>
                                <p className="text-sm text-text-muted leading-relaxed">
                                    A-4 Fatehsingh Market, Opp. Railway Post Office, Jaipur 302006, Rajasthan, India
                                </p>
                                <a href="https://maps.google.com" target="_blank" className="text-sm font-semibold text-accent mt-3 inline-block hover:underline">View on Map</a>
                            </div>

                            <p className="text-xs text-text-muted text-center italic">
                                Note: This form sends an enquiry. We will contact you to confirm room availability and final pricing. No payment is required right now.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
            <div className="hidden lg:block mt-auto"><Footer /></div>
        </div>
    )
}

export default function BookingPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background"><div className="w-10 h-10 border-4 border-accent border-t-transparent flex rounded-full animate-spin"></div></div>}>
            <BookingForm />
        </Suspense>
    )
}
