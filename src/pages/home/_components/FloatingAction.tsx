import { Phone, X, MessageCircle } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FloatingAction = () => {
    const [visible, setVisible] = useState(true);
    const [expanded, setExpanded] = useState(false);

    if (!visible) return null;

    return (
        <div className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-3">
            <AnimatePresence>
                {/* Dismiss button (only shows on hover/expanded of the container) */}
                {expanded && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        onClick={() => setVisible(false)}
                        aria-label="Dismiss"
                        className="w-8 h-8 bg-black/60 backdrop-blur-md hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors shadow-lg shadow-black/20 self-end mb-2"
                    >
                        <X size={14} />
                    </motion.button>
                )}
            </AnimatePresence>

            <div 
                className="flex flex-col items-end gap-3"
                onMouseEnter={() => setExpanded(true)}
                onMouseLeave={() => setExpanded(false)}
            >
                {/* WhatsApp button */}
                <motion.a
                    href="https://wa.me/917018311994?text=Hi%20Chhotu%20di%20Hatti!%20I%20want%20to%20place%20an%20order."
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group overflow-hidden bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white px-5 py-3.5 sm:px-6 sm:py-4 rounded-full font-bold flex items-center gap-3 shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.6)] transition-all border border-white/20"
                >
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
                    >
                        <MessageCircle size={22} className="shrink-0 drop-shadow-md" strokeWidth={2.5} />
                    </motion.div>
                    <div className="flex flex-col text-left leading-tight z-10">
                        <span className="text-[9px] sm:text-[10px] uppercase font-black tracking-widest text-green-100">WhatsApp</span>
                        <span className="text-sm sm:text-base tracking-tight font-black drop-shadow-md">Chat Now</span>
                    </div>
                    {/* Ripple effect */}
                    <div className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </motion.a>

                {/* Call buttons */}
                <motion.a
                    href="tel:+919459611012"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group overflow-hidden bg-gradient-to-br from-yellow-400 via-amber-400 to-yellow-600 text-[#4a0e0e] px-5 py-3.5 sm:px-6 sm:py-4 rounded-full font-bold flex items-center gap-3 shadow-[0_8px_30px_rgba(251,191,36,0.5)] hover:shadow-[0_12px_40px_rgba(251,191,36,0.7)] transition-all border border-white/40"
                >
                    <motion.div
                        animate={{ rotate: [0, 15, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 2 }}
                    >
                        <Phone size={22} className="shrink-0 drop-shadow-sm" strokeWidth={2.5} />
                    </motion.div>
                    <div className="flex flex-col text-left leading-tight z-10">
                        <span className="text-[9px] sm:text-[10px] uppercase font-black tracking-[0.2em] text-yellow-900/60 drop-shadow-sm">Call Order</span>
                        <span className="text-sm sm:text-base tracking-tight font-black">94596 11012</span>
                    </div>
                    <motion.div 
                        className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12"
                        animate={{ x: ["-100%", "50%"] }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 1.5 }}
                    />
                </motion.a>

                <motion.a
                    href="tel:+917651000015"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group overflow-hidden bg-gradient-to-br from-yellow-400 via-amber-400 to-yellow-600 text-[#4a0e0e] px-5 py-3.5 sm:px-6 sm:py-4 rounded-full font-bold flex items-center gap-3 shadow-[0_8px_30px_rgba(251,191,36,0.5)] hover:shadow-[0_12px_40px_rgba(251,191,36,0.7)] transition-all border border-white/40"
                >
                    <motion.div
                        animate={{ rotate: [0, 15, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 2 }}
                    >
                        <Phone size={22} className="shrink-0 drop-shadow-sm" strokeWidth={2.5} />
                    </motion.div>
                    <div className="flex flex-col text-left leading-tight z-10">
                        <span className="text-[9px] sm:text-[10px] uppercase font-black tracking-[0.2em] text-yellow-900/60 drop-shadow-sm">Call Order</span>
                        <span className="text-sm sm:text-base tracking-tight font-black">76510 00015</span>
                    </div>
                    <motion.div 
                        className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12"
                        animate={{ x: ["-100%", "50%"] }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 1.5 }}
                    />
                </motion.a>
            </div>
        </div>
    );
};

export default FloatingAction;
