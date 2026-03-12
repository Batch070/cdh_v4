import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const heroImages = ["/hero-bg.png", "/image1.jpg", "/image2.jpg"];

const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative h-screen min-h-[640px] flex items-center justify-center text-center px-4 overflow-hidden">
            {/* Sliding background images */}
            <AnimatePresence mode="popLayout">
                <motion.img
                    key={currentImage}
                    src={heroImages[currentImage]}
                    alt="Chhotu di Hatti Sweets Display"
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1.0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                />
            </AnimatePresence>

            {/* Light overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50" />

            {/* Subtle warm glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,200,0,0.05)_0%,transparent_70%)]" />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center pt-36 lg:pt-44">

                {/* Promotional Offer Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-yellow-500/20 border border-yellow-400/30 backdrop-blur-md text-yellow-100 shadow-[0_0_15px_rgba(234,88,12,0.3)]">
                        <span className="text-lg">🛵</span>
                        <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase">Free Delivery within 3 KM</span>
                        <span className="text-xs sm:text-sm text-yellow-300 font-bold hidden sm:inline">(on orders above ₹499)</span>
                    </div>
                </motion.div>

                {/* Logo */}
                <motion.img
                    src="/logo.png"
                    alt="Chhotu di Hatti"
                    className="w-40 h-40 md:w-52 md:h-52 object-contain mb-6 drop-shadow-2xl"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Location badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="text-white/90 text-sm font-light tracking-[0.1em] uppercase mb-8 drop-shadow-md"
                >
                    — Lambloo Road, Baru, Hamirpur (H.P) —
                </motion.div>

                {/* Main title */}
                <motion.h1
                    className="text-white font-serif leading-[0.88] mb-4 drop-shadow-lg"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="block text-5xl md:text-6xl lg:text-8xl font-medium tracking-tight">Chhotu di</span>
                    <span className="block text-4xl md:text-5xl lg:text-7xl font-light tracking-[0.2em] text-yellow-300 uppercase mt-2">HATTI</span>
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    className="text-white/80 font-serif italic text-lg md:text-xl mb-10 max-w-md mx-auto font-light leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.85, duration: 0.9 }}
                >
                    Sweets & Bakers — Since 1971
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.05, duration: 0.7 }}
                >
                    <a href="tel:+919459611012"
                        className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-[#4a0e0e] font-bold uppercase tracking-widest text-xs px-10 py-4 rounded-xl shadow-lg shadow-yellow-900/30 hover:scale-105 transition-all duration-200"
                    >
                        Call Now
                    </a>
                    <Link to="/menu"
                        className="border border-white/30 text-white hover:bg-yellow-300 hover:text-[#4a0e0e] hover:border-yellow-300 font-bold uppercase tracking-widest text-xs px-10 py-4 rounded-xl transition-all duration-200 hover:scale-105"
                    >
                        View Menu
                    </Link>
                </motion.div>

                {/* Info row */}
                <motion.div
                    className="mt-14 flex flex-wrap items-center justify-center gap-8 text-white/50 text-[11px]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3, duration: 0.8 }}
                >
                    {[
                        { icon: "✦", text: "Fresh Sweets Daily" },
                        { icon: "🍰", text: "Bakery & Pastry" },
                        { icon: "📍", text: "Hamirpur, H.P." },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                            {i > 0 && <span className="w-px h-4 bg-white/20 mr-2" />}
                            <span className="text-yellow-400/60">{item.icon}</span>
                            <span className="tracking-wider uppercase font-semibold text-[10px] text-white/60">{item.text}</span>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/30 text-[9px] uppercase tracking-widest gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6 }}
            >
                <span>Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                >
                    <ChevronDown size={14} />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
