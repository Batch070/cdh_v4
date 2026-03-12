import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

const socialLinks = [
    {
        icon: <Instagram size={16} />,
        href: "https://www.instagram.com/chhotu_di_hatti_hamirpur_baru?igsh=MXNmZXo0ZW80MnFi",
        label: "Instagram",
    },
    {
        icon: <Facebook size={16} />,
        href: "https://www.facebook.com/p/Chhotu-di-hatti-100063722003702/",
        label: "Facebook",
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
        <footer className="bg-[#4a0e0e] text-white/60 font-sans text-sm">
            <div className="max-w-6xl mx-auto px-6 pt-8 pb-6 md:pt-12 md:pb-8">

                {/* Grid */}
                <div className="flex flex-col sm:grid sm:grid-cols-3 gap-8 md:gap-10 mb-8 md:mb-10">

                    {/* Col 1: Brand */}
                    <div className="flex flex-col items-center sm:items-start gap-2 sm:gap-3 text-center sm:text-left">
                        <img src="/logo.png" alt="Chhotu di Hatti Logo" className="w-12 h-12 sm:w-14 sm:h-14 object-contain drop-shadow-lg" />
                        <h2 className="font-serif text-base sm:text-lg font-bold text-white">Chhotu di Hatti</h2>
                        <p className="text-[10px] sm:text-xs text-white/40 leading-relaxed max-w-[200px]">
                            Authentic Indian sweets, bakery items & delicious fast food — since 1971. Proprietor: Pawan Kumar.
                        </p>

                        {/* Social icons */}
                        <div className="flex items-center gap-3 mt-1 sm:mt-2">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-yellow-400 hover:bg-yellow-900/40 transition-all"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                        
                        {/* Google Rating Badge */}
                        <a 
                            href="https://share.google/iUswKBWe8IWrsHWVT" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-3 sm:mt-4 inline-flex items-center gap-2.5 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 px-3.5 py-2 rounded-xl transition-all duration-300"
                        >
                            <div className="bg-white p-1 rounded-full shrink-0">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-center gap-0.5 text-yellow-500">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-[10px] font-medium text-white/80 uppercase tracking-wider mt-0.5 leading-none">Rate us on Google</span>
                            </div>
                        </a>
                    </div>

                    {/* Mobile Row: Quick Links & Contact side-by-side */}
                    <div className="grid grid-cols-2 sm:col-span-2 sm:flex sm:justify-around gap-6 sm:gap-10 border-t sm:border-t-0 border-white/10 pt-6 sm:pt-0">
                        {/* Col 2: Quick Links */}
                        <div className="flex flex-col items-start gap-2.5 sm:gap-3">
                            <p className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-white/30 mb-0.5 sm:mb-1">Quick Links</p>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    to={link.href}
                                    className="text-[11px] sm:text-xs hover:text-yellow-300 transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Col 3: Contact */}
                        <div className="flex flex-col items-start gap-2.5 sm:gap-3">
                            <p className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-white/30 mb-0.5 sm:mb-1">Contact Us</p>
                        <a href="tel:+919459611012" className="flex items-center gap-2 text-xs hover:text-white transition-colors">
                            <Phone size={12} className="text-yellow-400 shrink-0" />
                            <span>+91 94596-11012</span>
                        </a>
                        <a href="tel:+919882245733" className="flex items-center gap-2 text-xs hover:text-white transition-colors">
                            <Phone size={12} className="text-yellow-400 shrink-0" />
                            <span>+91 98822-45733</span>
                        </a>
                        <a href="tel:+917018311994" className="flex items-center gap-2 text-xs hover:text-white transition-colors">
                            <Phone size={12} className="text-yellow-400 shrink-0" />
                            <span>+91 70183-11994</span>
                        </a>
                        <a href="https://wa.me/917018311994?text=Hi%20Chhotu%20di%20Hatti!%20I%20want%20to%20place%20an%20order." target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-green-400 hover:text-green-300 transition-colors">
                            <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.553 4.12 1.523 5.857L0 24l6.335-1.652A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.875 0-3.63-.51-5.138-1.398l-.363-.216-3.762.99.999-3.648-.238-.378A9.69 9.69 0 012.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75z"/></svg>
                            <span>Chat on WhatsApp</span>
                        </a>
                        <div className="flex items-start gap-2 text-xs">
                            <MapPin size={12} className="text-yellow-400 shrink-0 mt-0.5" />
                            <span>Lambloo Road, Baru,<br />Hamirpur (H.P)</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                            <Clock size={12} className="text-yellow-400 shrink-0" />
                            <span>Open Daily</span>
                        </div>
                    </div>
                    </div>
                </div>

                {/* Divider + copyright */}
                <div className="border-t border-white/10 pt-8 pb-4 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left text-[10px] tracking-widest uppercase text-white/25">
                    <span className="leading-relaxed">© {new Date().getFullYear()} Chhotu di Hatti – Sweets & Bakers.<br className="sm:hidden" /> All Rights Reserved.</span>
                    <a href="tel:7087952120" className="flex items-center gap-2 normal-case tracking-normal text-white/40 hover:text-white/70 transition-colors mt-2 sm:mt-0 p-2 sm:p-0">
                        Developed by
                        <img src="/webcosmo.svg" alt="WebCosmo" className="h-6 sm:h-5 w-auto opacity-60 hover:opacity-100 transition-opacity" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
