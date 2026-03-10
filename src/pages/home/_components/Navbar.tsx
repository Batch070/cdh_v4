import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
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
        <>
            <nav className={cn(
                "w-full z-50 px-6 lg:px-12 py-3 flex items-center justify-between transition-all duration-300",
                transparent
                    ? "absolute top-0 left-0 right-0 text-white"
                    : "absolute top-0 left-0 right-0 text-white backdrop-blur-md bg-black/25"
            )}>
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 shrink-0">
                    <img
                        src="/logo.png"
                        alt="Belgium Café Logo"
                        className="w-14 h-14 object-contain drop-shadow-lg"
                    />
                    <div className="hidden sm:block">
                        <h1 className="font-serif text-lg font-bold tracking-widest uppercase leading-none text-white">Belgium Café</h1>
                        <p className="text-[9px] tracking-[0.2em] text-white/50 uppercase">Hamirpur</p>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={cn(
                                "relative py-1 transition-colors hover:text-yellow-400",
                                location.pathname === link.href ? "text-yellow-400" : "text-white/70"
                            )}
                        >
                            {link.label}
                            {location.pathname === link.href && (
                                <motion.span
                                    layoutId="nav-underline"
                                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-yellow-400 rounded-full"
                                />
                            )}
                        </Link>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <a href="tel:+919736411919" className="flex items-center gap-2 text-xs text-white/70 hover:text-white transition-colors">
                        <Phone size={13} />
                        <span>+91 97364 11919</span>
                    </a>
                    <a href="tel:+919736411919">
                        <Button variant="orange" size="sm" className="rounded font-bold px-5 text-[10px] uppercase tracking-wider">Book Table</Button>
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button className="md:hidden text-white p-1" onClick={() => setMobileOpen(!mobileOpen)}>
                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25 }}
                        className="fixed top-0 left-0 right-0 bottom-0 backdrop-blur-xl bg-[#1a110e]/80 z-40 flex flex-col items-center justify-center gap-8"
                    >
                        <button className="absolute top-6 right-6 text-white" onClick={() => setMobileOpen(false)}>
                            <X size={26} />
                        </button>
                        <Link to="/" className="flex flex-col items-center gap-3 mb-4" onClick={() => setMobileOpen(false)}>
                            <img src="/logo.png" alt="Belgium Café Logo" className="w-24 h-24 object-contain" />
                        </Link>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                onClick={() => setMobileOpen(false)}
                                className={cn(
                                    "text-2xl font-serif font-bold transition-colors",
                                    location.pathname === link.href ? "text-yellow-400" : "text-white/80 hover:text-white"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <a href="tel:+919736411919" className="mt-4 bg-orange-500 text-black font-bold px-8 py-4 rounded-full text-sm tracking-wider uppercase">
                            Call: +91 97364 11919
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
