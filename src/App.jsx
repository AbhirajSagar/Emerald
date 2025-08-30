"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function App() 
{
    const [showModal, setShowModal] = useState(false)
    const [modalType, setModalType] = useState("")

    const openModal = (type) =>
    {
        setModalType(type)
        setShowModal(true)
    }

    return (
        <div className="bg-gradient-to-br from-[#DDF4E7] via-white to-[#C8EADB] min-h-screen font-[Parkinsans] text-[#124170] flex flex-col">
            
            {/* Navbar */}
            <nav className="flex justify-between items-center px-10 py-5 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
                <h2 className="text-3xl font-extrabold text-[#26667F]">💎 Emerald</h2>
                <button 
                    onClick={() => openModal("contact")}
                    className="bg-[#26667F] text-[#DDF4E7] px-6 py-2 rounded-lg font-medium hover:bg-[#124170] transition hidden sm:flex"
                >
                    Contact
                </button>
            </nav>

            {/* Hero Section */}
            <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left gap-12 px-10 py-20">
                {/* Left Content */}
                <div className="flex-1">
                    <h2 className="text-6xl font-extrabold text-[#124170] leading-tight mb-6">
                        Earn <span className="text-[#67C090]">Emeralds</span>,  
                        Redeem Instantly
                    </h2>
                    <p className="text-xl text-[#26667F] max-w-xl mb-8 leading-relaxed">
                        Complete tasks, collect Emeralds, and cash out directly to your bank account. 
                        Fast, simple, and secure.
                    </p>
                    <button 
                        onClick={() => openModal("comingSoon")}
                        className="bg-[#67C090] text-white px-10 py-4 rounded-xl text-lg shadow-md hover:bg-[#26667F] transition"
                    >
                        Get Started
                    </button>
                </div>

                {/* Right Visual */}
                <div className="flex-1 flex justify-center">
                    <div className="w-72 h-[500px] bg-gradient-to-b from-[#26667F] to-[#67C090] rounded-3xl shadow-2xl p-6 flex flex-col justify-between text-white">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold mb-2">Emerald Balance</h3>
                            <p className="text-4xl font-extrabold">12,450 💎</p>
                        </div>
                        <div className="space-y-3">
                            <button className="w-full bg-white text-[#26667F] py-3 rounded-lg font-semibold hover:bg-[#DDF4E7] transition">
                                Redeem to Bank
                            </button>
                            <button className="w-full bg-[#124170] text-white py-3 rounded-lg font-semibold hover:bg-[#0e2c47] transition">
                                View Tasks
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="grid md:grid-cols-3 gap-8 px-10 py-20">
                <div className="p-8 bg-white rounded-2xl shadow-lg text-center hover:scale-105 transition">
                    <h3 className="text-2xl font-semibold text-[#124170] mb-3">💎 Earn Emeralds</h3>
                    <p className="leading-relaxed text-[#26667F]">Surveys, apps, games & more — every task pays you in Emeralds instantly.</p>
                </div>
                <div className="p-8 bg-white rounded-2xl shadow-lg text-center hover:scale-105 transition">
                    <h3 className="text-2xl font-semibold text-[#124170] mb-3">🏦 Direct Cashout</h3>
                    <p className="leading-relaxed text-[#26667F]">Withdraw Emeralds directly into your bank account with no hidden steps.</p>
                </div>
                <div className="p-8 bg-white rounded-2xl shadow-lg text-center hover:scale-105 transition">
                    <h3 className="text-2xl font-semibold text-[#124170] mb-3">⚡ Fast & Secure</h3>
                    <p className="leading-relaxed text-[#26667F]">Instant processing & top-grade security ensure smooth and reliable payouts.</p>
                </div>
            </section>

            {/* How It Works */}
            <section className="px-10 py-20 bg-[#124170] text-white text-center">
                <h2 className="text-4xl font-bold mb-10">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-10">
                    <div className="p-6 bg-white/10 rounded-xl">
                        <h3 className="text-2xl font-semibold mb-3">1️⃣ Sign Up</h3>
                        <p>Create your free account and get ready to earn Emeralds.</p>
                    </div>
                    <div className="p-6 bg-white/10 rounded-xl">
                        <h3 className="text-2xl font-semibold mb-3">2️⃣ Complete Tasks</h3>
                        <p>Play games, try apps, answer surveys and more to earn instantly.</p>
                    </div>
                    <div className="p-6 bg-white/10 rounded-xl">
                        <h3 className="text-2xl font-semibold mb-3">3️⃣ Redeem Instantly</h3>
                        <p>Cash out your Emeralds directly into your bank — no waiting.</p>
                    </div>
                </div>
            </section>


            {/* Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
                    >
                        <motion.div 
                            initial={{ scale: 0.8, opacity: 0, y: 50 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-10 text-center"
                        >
                            {modalType === "comingSoon" && (
                                <>
                                    <h2 className="text-3xl font-bold text-[#124170] mb-4">🚀 Coming Soon</h2>
                                    <p className="text-lg text-[#26667F] mb-6 leading-relaxed">
                                        We’re currently waiting for approval.<br/>
                                        The app is in development and launching very soon.
                                    </p>
                                </>
                            )}
                            {modalType === "contact" && (
                                <>
                                    <h2 className="text-3xl font-bold text-[#124170] mb-4">📩 Contact Us</h2>
                                    <p className="text-lg text-[#26667F] mb-6 leading-relaxed">
                                        Reach out anytime at: <br/>
                                        <span className="font-semibold">bluemarksstudios@gmail.com</span>
                                    </p>
                                </>
                            )}
                            <button 
                                onClick={() => setShowModal(false)}
                                className="bg-[#67C090] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#26667F] transition"
                            >
                                Close
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}