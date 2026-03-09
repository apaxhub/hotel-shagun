"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface BottomSheetFormProps {
    isOpen: boolean;
    onClose: () => void;
}

export function BottomSheetForm({ isOpen, onClose }: BottomSheetFormProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[70] bg-primary/50 backdrop-blur-sm lg:hidden"
                    />
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="fixed bottom-0 left-0 right-0 z-[80] flex max-h-[85vh] flex-col rounded-t-[2rem] bg-background lg:hidden"
                    >
                        <div className="flex h-12 w-full items-center justify-center rounded-t-[2rem]" onClick={onClose}>
                            <div className="h-1.5 w-12 rounded-full bg-border-warm" />
                        </div>

                        <div className="flex-1 overflow-y-auto px-6 pb-24 pt-2">
                            <div className="mb-6 flex items-center justify-between">
                                <h2 className="font-display text-[28px] font-medium text-primary">Check Availability</h2>
                                <button onClick={onClose} className="rounded-full bg-surface p-2 text-text-muted hover:text-primary">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <form action="/booking" className="space-y-5">
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted">Check-in</label>
                                    <Input type="date" name="checkin" required />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted">Check-out</label>
                                    <Input type="date" name="checkout" required />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted">Adults</label>
                                        <div className="relative">
                                            <select name="adults" className="flex h-12 w-full appearance-none rounded-md border border-border-warm bg-surface px-4 py-3 text-sm text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent" defaultValue="2">
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3</option>
                                                <option value="4">4</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-semibold uppercase tracking-widest text-text-muted">Children</label>
                                        <div className="relative">
                                            <select name="children" className="flex h-12 w-full appearance-none rounded-md border border-border-warm bg-surface px-4 py-3 text-sm text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent" defaultValue="0">
                                                <option value="0">0</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <Button type="submit" size="lg" className="w-full text-base">
                                        Search Rooms
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
