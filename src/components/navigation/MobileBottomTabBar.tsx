"use client"

import { Home, BedDouble, Image as ImageIcon, CalendarCheck } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function MobileBottomTabBar() {
    const pathname = usePathname()

    const tabs = [
        { label: "Home", icon: Home, route: "/" },
        { label: "Rooms", icon: BedDouble, route: "/rooms" },
        { label: "Gallery", icon: ImageIcon, route: "/#gallery" },
        { label: "Book", icon: CalendarCheck, route: "/booking" },
    ]

    return (
        <div className="fixed bottom-14 left-0 right-0 z-50 flex h-14 bg-surface border-t border-border-warm lg:hidden">
            {tabs.map((tab) => {
                // Simple active check
                const isActive = pathname === tab.route || (pathname.startsWith("/rooms") && tab.route === "/rooms")

                return (
                    <Link
                        key={tab.label}
                        href={tab.route}
                        className={`flex flex-1 flex-col items-center justify-center gap-1 transition-colors ${isActive ? "text-accent border-t-2 border-accent pt-0.5 pointer-events-none" : "text-text-muted hover:text-primary"
                            }`}
                    >
                        <tab.icon className="h-5 w-5" />
                        <span className="text-[10px] font-medium leading-none">{tab.label}</span>
                    </Link>
                )
            })}
        </div>
    )
}
