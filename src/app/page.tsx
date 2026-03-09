"use client"

import HeroSection from "@/components/home/HeroSection"
import Link from "next/link"
import { RoomPreview } from "@/components/home/RoomPreview"
import { AmenitiesSection } from "@/components/home/AmenitiesSection"
import { LocationSection } from "@/components/home/LocationSection"
import { RatingsSection } from "@/components/home/RatingsSection"
import { Footer } from "@/components/home/Footer"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />

      {/* Hotel Intro Strip */}
      <section className="bg-surface py-16 lg:py-24 relative overflow-hidden">
        {/* Subtle patterned background or decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="container mx-auto px-6 lg:px-8 max-w-4xl text-center relative z-10"
        >
          <p className="text-[11px] font-semibold uppercase tracking-widest text-accent mb-4">Top Rated Luxury Hotel in Jaipur</p>
          <h2 className="font-display text-[32px] lg:text-[44px] leading-tight text-primary mb-6 text-balance">
            An affordable premium heritage stay near Jaipur Railway Station
          </h2>
          <div className="w-16 h-px bg-accent mx-auto mb-8" />
          <p className="text-text-muted text-base lg:text-lg leading-relaxed mb-10 text-balance">
            Located just steps away from the main transit hub, Hotel Sagun offers an oasis of comfort and authentic Rajasthani hospitality. Recognized among the best places to stay in the Pink City, we feature 18 elegantly appointed AC rooms, complimentary high-speed internet, and 24-hour room service. Whether for business or leisure, experience a luxurious stay with premium amenities.
          </p>
          <Link href="/rooms" className="inline-flex items-center gap-2 border-2 border-accent text-accent hover:bg-accent-light px-8 py-3 rounded-full font-semibold transition-all duration-200 hover:scale-105 active:scale-95">
            Discover Our Rooms
          </Link>
        </motion.div>
      </section>

      <RoomPreview />
      <AmenitiesSection />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <HotelGallery />
      </motion.div>

      <LocationSection />
      <RatingsSection />
      <Footer />
    </div>
  )
}

function HotelGallery() {
  const photos = [
    {
      src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      className: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto",
      alt: "Luxury Hotel exterior and pool"
    },
    {
      src: "/images/deluxe_room.png",
      className: "md:col-span-1 md:row-span-1 aspect-square md:aspect-auto",
      alt: "Deluxe Heritage Room"
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      className: "md:col-span-1 md:row-span-2 aspect-[4/5] md:aspect-auto",
      alt: "Fine Dining Restaurant"
    },
    {
      src: "/images/hotel_lobby.png",
      className: "md:col-span-1 md:row-span-1 aspect-square md:aspect-auto",
      alt: "Elegant Hotel Lobby"
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
      className: "md:col-span-2 md:row-span-1 aspect-video md:aspect-auto",
      alt: "Premium Suite Bathroom"
    },
    {
      src: "/images/hotel_restaurant.png",
      className: "md:col-span-2 md:row-span-1 aspect-video md:aspect-auto",
      alt: "Restaurant Ambience"
    }
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8 }
    }
  }

  return (
    <section id="gallery" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-accent mb-4">Our Spaces</p>
          <h2 className="font-display text-[36px] lg:text-[48px] leading-tight text-primary mb-6 text-balance">
            Discover Our Heritage Property
          </h2>
          <div className="w-16 h-px bg-accent mx-auto" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[280px] gap-4 lg:gap-6"
        >
          {photos.map((photo, i) => (
            <motion.div
              variants={item}
              key={i}
              className={`relative overflow-hidden group shadow-card rounded-[2px] ${photo.className}`}
            >
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
              <img
                src={photo.src}
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                alt={photo.alt}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
