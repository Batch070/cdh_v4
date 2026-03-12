import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

interface NavbarProps {
    transparent?: boolean;
}

const Navbar = ({ transparent = true }: NavbarProps) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    return (
        <header className={cn(
            "absolute top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300"
        )}>
            {/* Promotional Banner */}
            <div className="bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 text-[#4a0e0e] text-[10px] sm:text-xs font-bold py-2 relative overflow-hidden shadow-sm flex items-center">
                <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none z-20"
                />
                <div className="flex whitespace-nowrap animate-marquee-slow w-max relative z-10">
                    {[...Array(8)].map((_, i) => (
                        <span key={i} className="flex items-center justify-center gap-2 tracking-widest uppercase px-6">
                            <span className="text-sm sm:text-base">🛵</span>
                            Free Delivery within 3 KM on orders above ₹499
                            <Sparkles size={14} className="text-[#4a0e0e]/50 hidden sm:block" />
                        </span>
                    ))}
                </div>
            </div>

            <nav className={cn(
                "w-full px-4 sm:px-6 lg:px-12 py-3 sm:py-4 flex items-center justify-between transition-colors",
                transparent ? "text-white" : "text-white"
            )}>
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 shrink-0 group">
                    <div className="relative">
                        <img
                            src="/logo.png"
                            alt="Chhotu di Hatti Logo"
                            className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                        />
                        <motion.div
                            className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100"
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                    <div className="hidden lg:block">
                        <h1 className="font-serif text-lg font-bold tracking-wide uppercase leading-none text-white drop-shadow-md">Chhotu di Hatti</h1>
                        <p className="text-[10px] tracking-[0.2em] text-yellow-300 uppercase font-medium">Sweets & Bakers</p>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 text-xs sm:text-sm font-bold tracking-wider uppercase">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={cn(
                                "relative py-2 transition-colors hover:text-yellow-300",
                                location.pathname === link.href ? "text-yellow-300" : "text-white/80"
                            )}
                        >
                            {link.label}
                            {location.pathname === link.href && (
                                <motion.span
                                    layoutId="nav-underline"
                                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full shadow-[0_0_8px_rgba(250,204,21,0.6)]"
                                />
                            )}
                        </Link>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-5">
                    <div className="flex flex-col items-end gap-0.5">
                        <a href="tel:+919459611012" className="flex items-center gap-2 text-xs font-bold tracking-widest text-white/80 hover:text-yellow-300 transition-colors">
                            <Phone size={14} className="animate-pulse text-yellow-500" />
                            <span>+91 94596-11012</span>
                        </a>
                        <a href="tel:+917651000015" className="flex items-center gap-2 text-xs font-bold tracking-widest text-white/80 hover:text-yellow-300 transition-colors">
                            <Phone size={14} className="animate-pulse text-yellow-500" />
                            <span>+91 76510-00015</span>
                        </a>
                    </div>
                    <a href="tel:+919459611012">
                        <Button variant="outline" size="sm" className="rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-[#4a0e0e] font-black px-6 py-4 text-[11px] uppercase tracking-widest border-0 shadow-[0_0_15px_rgba(251,191,36,0.5)] hover:shadow-[0_0_25px_rgba(251,191,36,0.7)] transition-all hover:scale-105">
                            Order Now
                        </Button>
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="absolute top-[80px] sm:top-[110px] left-4 right-4 rounded-3xl bg-[#4a0e0e]/60 backdrop-blur-2xl z-40 flex flex-col items-center justify-start py-8 gap-5 px-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] border border-white/20"
                    >
                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.href}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link
                                    to={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={cn(
                                        "text-2xl font-serif font-bold transition-all inline-block",
                                        location.pathname === link.href ? "text-yellow-400 scale-110 drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]" : "text-white/80 hover:text-white"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            </motion.div>
                        ))}
                        
                        <motion.div 
                            className="w-full h-px bg-white/10 my-4"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.5 }}
                        />

                        <motion.a 
                            href="tel:+919459611012" 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="w-full max-w-sm bg-gradient-to-r from-yellow-400 to-amber-500 text-[#4a0e0e] font-black px-6 py-4 rounded-2xl text-[11px] sm:text-xs tracking-widest uppercase flex flex-col items-center gap-1.5 shadow-[0_10px_30px_rgba(251,191,36,0.3)]"
                        >
                            <span>Call to Order</span>
                            <span className="text-base sm:text-lg">+91 94596-11012</span>
                        </motion.a>
                        <motion.a 
                            href="tel:+917651000015" 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="w-full max-w-sm bg-gradient-to-r from-yellow-400 to-amber-500 text-[#4a0e0e] font-black px-6 py-3 rounded-2xl text-[11px] sm:text-xs tracking-widest uppercase flex flex-col items-center gap-1.5 shadow-[0_10px_30px_rgba(251,191,36,0.3)]"
                        >
                            <span>Call to Order</span>
                            <span className="text-base sm:text-lg">+91 76510-00015</span>
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
