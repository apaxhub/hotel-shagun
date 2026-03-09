import Link from "next/link"

export function Footer() {
    return (
        <>
            <section className="bg-primary pt-24 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#C9A66B 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
                <div className="container mx-auto px-6 lg:px-8 text-center relative z-10">
                    <h2 className="font-display text-[40px] lg:text-[56px] text-cream leading-tight mb-6">
                        Ready to book your stay?
                    </h2>
                    <p className="text-cream/80 text-lg mb-10 max-w-xl mx-auto">
                        Experience the vibrant culture of Jaipur while enjoying the quiet comfort of Hotel Sagun. Best rates guaranteed when you book direct.
                    </p>
                    <Link href="/booking" className="inline-block bg-accent text-primary font-semibold px-10 py-4 rounded-lg text-lg hover:bg-accent-hover transition-all shimmer_on_hover shadow-glow">
                        Check Availability
                    </Link>
                </div>
            </section>

            <footer className="bg-surface pt-16 pb-24 lg:pb-10 border-t border-border-warm">
                <div className="container mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-12">
                        <div className="md:col-span-2">
                            <Link href="/" className="font-display text-[28px] text-primary block mb-4">
                                Hotel Sagun
                            </Link>
                            <p className="text-text-muted max-w-sm mb-6">
                                A-4 Fatehsingh Market, Opp. Railway Post Office, Jaipur 302006, Rajasthan, India
                            </p>
                            <div className="space-y-2 text-sm text-text-muted">
                                <p>Phone: +91 98765 43210</p>
                                <p>Email: reservations@hotelsagun.in</p>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold text-primary mb-4">Quick Links</h4>
                            <ul className="space-y-3 text-sm text-text-muted">
                                <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                                <li><Link href="/rooms" className="hover:text-accent transition-colors">Our Rooms</Link></li>
                                <li><Link href="/gallery" className="hover:text-accent transition-colors">Photo Gallery</Link></li>
                                <li><Link href="/booking" className="hover:text-accent transition-colors">Book Now</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-primary mb-4">Policies</h4>
                            <ul className="space-y-3 text-sm text-text-muted">
                                <li>Check-in: 1:00 PM</li>
                                <li>Check-out: 11:00 AM</li>
                                <li><Link href="/policies" className="hover:text-accent transition-colors">Terms & Conditions</Link></li>
                                <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-border-warm text-center md:text-left text-sm text-text-muted flex items-center justify-between flex-wrap gap-4">
                        <p>&copy; {new Date().getFullYear()} Hotel Sagun. All rights reserved.</p>
                        <p>Designed for comfort in the Pink City.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}
