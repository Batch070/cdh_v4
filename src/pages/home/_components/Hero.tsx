import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

// High-quality coffee shop background from Unsplash
const BG_IMAGE = "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=1920";

const Hero = () => {
    return (
        <section className="relative h-screen min-h-[640px] flex items-center justify-center text-center px-4 overflow-hidden">
            {/* Full background image with slight zoom animation */}
            <motion.img
                src={BG_IMAGE}
                alt="Belgium Café interior"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1.0 }}
                transition={{ duration: 8, ease: "easeOut" }}
            />

            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />

            {/* Subtle green tint overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(21,128,61,0.07)_0%,transparent_70%)]" />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center pt-24">

                {/* Logo */}
                <motion.img
                    src="/logo.png"
                    alt="Belgium Café"
                    className="w-44 h-44 object-contain mb-6 drop-shadow-2xl"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Location badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="px-5 py-2 rounded-full border border-yellow-500/40 bg-yellow-500/10 text-yellow-300 text-[11px] font-bold tracking-[0.25em] uppercase mb-6"
                >
                    — Hamirpur, Himachal Pradesh —
                </motion.div>

                {/* Main title */}
                <motion.h1
                    className="text-white font-serif leading-[0.88] mb-4 drop-shadow-lg"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="block text-7xl md:text-8xl lg:text-[9rem] font-bold tracking-tight">Belgium</span>
                    <span className="block text-5xl md:text-6xl lg:text-8xl font-light tracking-[0.3em] text-cafegreen-400 uppercase mt-1">CAFÉ</span>
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    className="text-white/80 font-serif italic text-lg md:text-xl mb-10 max-w-md mx-auto font-light leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.85, duration: 0.9 }}
                >
                    Where Belgian flavours meet warm conversations
                </motion.p>

                {/* CTA buttons */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.05, duration: 0.7 }}
                >
                    <a href="tel:+919736411919"
                        className="bg-cafegreen-700 hover:bg-cafegreen-600 text-white font-bold uppercase tracking-widest text-xs px-10 py-4 rounded-xl shadow-lg shadow-cafegreen-900/30 hover:scale-105 transition-all duration-200"
                    >
                        Reserve A Table
                    </a>
                    <Link to="/menu"
                        className="border border-white/30 text-white hover:bg-white hover:text-black font-bold uppercase tracking-widest text-xs px-10 py-4 rounded-xl transition-all duration-200 hover:scale-105"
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
                        { icon: "✦", text: "Premium Quality" },
                        { icon: "⌚", text: "Open Daily 10AM – 10PM" },
                        { icon: "📍", text: "Hamirpur, H.P." },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                            {i > 0 && <span className="w-px h-4 bg-white/20 mr-2" />}
                            <span className="text-yellow-500/60">{item.icon}</span>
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
