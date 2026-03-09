"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const pathname = usePathname()

    const isHomePage = pathname === "/"
    const isTransparent = isHomePage && !scrolled
    const textColor = isTransparent ? "text-cream" : "text-primary"
    const hoverColor = isTransparent ? "hover:text-cream/80" : "hover:text-accent"

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <nav
            className={cn(
                "hidden lg:block fixed top-0 w-full z-50 transition-all duration-500",
                isTransparent
                    ? "bg-transparent py-8"
                    : "bg-surface/90 backdrop-blur-md border-b border-border-warm shadow-sm py-4"
            )}
        >
            <div className="container mx-auto px-8 flex items-center justify-between">
                <Link href="/" className={cn("font-display text-[26px] font-medium tracking-wide transition-colors duration-500", textColor)}>
                    Hotel Sagun
                </Link>

                <div className={cn("flex items-center gap-8 transition-colors duration-500", textColor)}>
                    <Link href="/rooms" className={cn("text-sm font-medium transition-colors", hoverColor)}>Rooms</Link>
                    {/* <Link href="/#amenities" className={cn("text-sm font-medium transition-colors", hoverColor)}>Amenities</Link> */}
                    <Link href="/#gallery" className={cn("text-sm font-medium transition-colors", hoverColor)}>Gallery</Link>
                    <Link href="/#location" className={cn("text-sm font-medium transition-colors", hoverColor)}>Location</Link>
                </div>

                <Link
                    href="/booking"
                    className="bg-accent text-primary px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-hover transition-all shimmer_on_hover shadow-md"
                >
                    Book Now
                </Link>
            </div>
        </nav>
    )
}
