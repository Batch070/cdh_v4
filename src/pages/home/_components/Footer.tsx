import { Phone, MapPin, Clock, Instagram, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const socialLinks = [
    {
        icon: <Instagram size={16} />,
        href: "https://instagram.com",
        label: "Instagram",
    },
    {
        icon: <Facebook size={16} />,
        href: "https://facebook.com",
        label: "Facebook",
    },
    {
        icon: <Youtube size={16} />,
        href: "https://youtube.com",
        label: "YouTube",
    },
];

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

const Footer = () => {
    return (
        <footer className="bg-[#1a110e] text-white/60 font-sans text-sm">
            <div className="max-w-6xl mx-auto px-6 pt-12 pb-8">

                {/* 3-column grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">

                    {/* Col 1: Brand */}
                    <div className="flex flex-col items-center sm:items-start gap-3 text-center sm:text-left">
                        <img src="/logo.png" alt="Belgium Café Logo" className="w-14 h-14 object-contain drop-shadow-lg" />
                        <h2 className="font-serif text-lg font-bold text-white">Belgium Café</h2>
                        <p className="text-xs text-white/40 leading-relaxed max-w-[180px]">
                            Hand-crafted coffees, exquisite desserts & unforgettable meals in Hamirpur.
                        </p>

                        {/* Social icons */}
                        <div className="flex items-center gap-3 mt-2">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-cafegreen-400 hover:bg-cafegreen-900/40 transition-all"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2: Quick Links */}
                    <div className="flex flex-col items-center sm:items-start gap-3">
                        <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-1">Quick Links</p>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className="text-xs hover:text-white hover:text-yellow-400 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Col 3: Contact */}
                    <div className="flex flex-col items-center sm:items-start gap-3">
                        <p className="text-[10px] font-bold tracking-widest uppercase text-white/30 mb-1">Contact Us</p>
                        <a href="tel:+919736411919" className="flex items-center gap-2 text-xs hover:text-white transition-colors">
                            <Phone size={12} className="text-cafegreen-400 shrink-0" />
                            <span>+91 97364 11919</span>
                        </a>
                        <div className="flex items-start gap-2 text-xs">
                            <MapPin size={12} className="text-cafegreen-400 shrink-0 mt-0.5" />
                            <span>Anu, Hamirpur,<br />Himachal Pradesh 177005</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                            <Clock size={12} className="text-cafegreen-400 shrink-0" />
                            <span>Mon – Sun: 10AM – 10PM</span>
                        </div>
                    </div>
                </div>

                {/* Divider + copyright */}
                <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-widest uppercase text-white/25">
                    <span>© {new Date().getFullYear()} Belgium Cafe Hamirpur. All Rights Reserved.</span>
                    <span className="flex items-center gap-1.5 normal-case tracking-normal text-white/40 hover:text-white/70 transition-colors">
                        Developed by
                        <img src="/webcosmo.svg" alt="WebCosmo" className="h-6 w-auto opacity-60 hover:opacity-100 transition-opacity" />
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
