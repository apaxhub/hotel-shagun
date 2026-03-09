"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function MobileStickyBookingBar() {
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30, delay: 0.5 }}
            className="fixed bottom-0 left-0 right-0 z-[60] h-14 bg-accent shadow-sticky-bar lg:hidden"
        >
            <Link
                href="/booking"
                className="flex h-full w-full items-center justify-center text-sm font-semibold text-primary transition-colors hover:bg-accent-hover mobile_pulse_glow"
            >
                Book Now · From ₹1,299/night
            </Link>
        </motion.div>
    )
}
