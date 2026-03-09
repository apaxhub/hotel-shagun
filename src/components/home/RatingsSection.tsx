import { Star } from "lucide-react"

export function RatingsSection() {
    return (
        <section className="bg-background py-16 border-t border-border-warm">
            <div className="container mx-auto px-6 lg:px-8 text-center max-w-4xl">
                <h2 className="font-display text-[28px] text-primary mb-10">Trusted by Guests on</h2>
                <div className="flex flex-wrap justify-center gap-6 lg:gap-14 opacity-80">
                    <div className="flex flex-col items-center">
                        <span className="font-display text-2xl font-bold tracking-tight text-[#002C77]">Booking.com</span>
                        <div className="flex text-[#F5A623] mt-1"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-display text-2xl font-bold tracking-tight text-[#D41200]">Hotels.com</span>
                        <div className="flex text-[#F5A623] mt-1"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-display text-2xl font-bold tracking-tight text-[#00AF87]">TripAdvisor</span>
                        <div className="flex text-[#00AF87] mt-1"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-display text-2xl font-bold tracking-tight text-[#33A2FF]">EaseMyTrip</span>
                        <span className="text-xs font-medium text-text-muted mt-1 uppercase tracking-wider">Value for money</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
