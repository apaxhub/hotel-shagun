import { Wifi, Car, Coffee, Clock, Briefcase, UtensilsCrossed, Shirt, Newspaper, Plane, ShoppingCart, Accessibility, Package, CarFront, ConciergeBell, CheckCircle } from "lucide-react"

export const AMENITIES = [
    { key: "wifi", label: "Free Wi-Fi", detail: "Throughout the property", icon: Wifi },
    { key: "parking", label: "Free Parking", detail: "On-site car park", icon: Car },
    { key: "breakfast", label: "Continental Breakfast", detail: "Daily, included", icon: Coffee },
    { key: "room_service", label: "24/7 Room Service", detail: "Round the clock", icon: Clock },
    { key: "business", label: "24h Business Centre", detail: "Fax, photocopy, meeting rooms", icon: Briefcase },
    { key: "restaurants", label: "2 Restaurants On-site", detail: "Indian cuisine + snack bar/deli", icon: UtensilsCrossed },
    { key: "laundry", label: "Dry Cleaning & Laundry", detail: "Ironing service available", icon: Shirt },
    { key: "newspapers", label: "Complimentary Newspapers", detail: "Daily", icon: Newspaper },
    { key: "airport", label: "Airport Shuttle", detail: "Transfer available on request", icon: Plane },
    { key: "front_desk", label: "24h Front Desk", detail: "00:00–23:59 daily", icon: ConciergeBell }
]

export const ROOMS = [
    {
        id: "double",
        name: "Double Room",
        beds: "Double Bed",
        occupancy: "2 guests",
        amenities: ["AC", "Flat-screen LED TV", "Satellite Channels", "Free Wi-Fi", "Free Toiletries", "Hair Dryer", "City View"],
        price: 1299,
        image: "/images/standard_room.png"
    },
    {
        id: "deluxe_double",
        name: "Deluxe Double Room",
        beds: "King Bed",
        occupancy: "2 guests",
        amenities: ["AC", "LED TV", "Premium Bedding", "Plush Linens", "Hydromassage Shower", "Free Wi-Fi"],
        price: 1950,
        note: "₹500 cashback on bookings >₹5K",
        image: "/images/deluxe_room.png"
    },
    {
        id: "triple_family",
        name: "Triple / Family Room",
        beds: "3 Beds",
        occupancy: "3 guests",
        amenities: ["AC", "Flat-screen LED TV", "Free Wi-Fi", "City View", "Free Toiletries"],
        price: null,
        priceNote: "On Request",
        image: "/images/triple_room.png"
    }
]
