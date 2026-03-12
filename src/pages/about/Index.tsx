import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";
import { Clock, Phone, MapPin, Award, Star, Heart } from "lucide-react";

const stats = [
    { value: "50+", label: "Years Legacy", icon: <Award size={20} /> },
    { value: "150+", label: "Menu Items", icon: <Star size={20} /> },
    { value: "7", label: "Days a Week", icon: <Clock size={20} /> },
    { value: "⭐", label: "Top Rated", icon: <Heart size={20} /> },
];

const AboutPage = () => {
    return (
        <div className="min-h-screen font-sans bg-cream-50 bg-grid">
            <Navbar transparent={false} />

            {/* Hero */}
            <section className="relative text-white h-[60vh] min-h-[500px] flex items-center justify-center px-6 overflow-hidden">
                <img
                    src="/about-us-interior.jpg"
                    alt="Chhotu di Hatti Interior"
                    className="absolute inset-0 w-full h-full object-cover grayscale-[30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,200,0,0.05)_0%,transparent_70%)]" />
                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center pt-24 text-center">
                    <AnimateSection>
                        <p className="text-yellow-300 text-xs font-bold tracking-[0.3em] uppercase mb-4 drop-shadow-md">Our Story</p>
                        <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tight text-white drop-shadow-lg">About Us</h1>
                        <p className="text-white/90 font-serif italic text-xl max-w-xl mx-auto drop-shadow-md">
                            Hamirpur's beloved sweet shop — serving authentic flavours since 1971.
                        </p>
                    </AnimateSection>
                </div>
            </section>

            <MarqueeStripe />

            {/* Stats */}
            <section className="py-16 px-6 max-w-5xl mx-auto">
                <AnimateStagger className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((s) => (
                        <AnimateItem key={s.label} className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm">
                            <div className="text-yellow-500 flex justify-center mb-3">{s.icon}</div>
                            <div className="text-4xl font-serif font-bold text-yellow-600 mb-1">{s.value}</div>
                            <div className="text-xs font-bold tracking-widest text-gray-400 uppercase">{s.label}</div>
                        </AnimateItem>
                    ))}
                </AnimateStagger>
            </section>

            {/* Story text */}
            <section className="py-16 px-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <AnimateSection variant="fadeLeft">
                        <div className="rounded-3xl overflow-hidden shadow-2xl relative">
                            <img
                                src="/about-us-interior.jpg"
                                alt="Inside Chhotu di Hatti"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </AnimateSection>
                    <AnimateSection variant="fadeRight">
                        <p className="text-yellow-600 text-xs font-bold tracking-widest uppercase mb-4">★ Hamirpur, H.P.</p>
                        <h2 className="text-4xl font-serif font-bold text-[#4a0e0e] mb-6 leading-tight">
                            Hamirpur's Most <span className="text-yellow-600 italic font-light">Beloved</span> Sweet Shop
                        </h2>
                        <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                            Chhotu di Hatti has been the heart of Hamirpur's sweet culture since 1971. Located on Lambloo Road, Baru, our shop offers a wide variety of authentic Indian sweets, freshly baked cakes, hot fast food, and refreshing beverages.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed text-sm">
                            Under the trusted ownership of Pawan Kumar, we've been delighting generations of customers with our quality and taste. <strong className="text-[#4a0e0e]">From Barfi to Burgers, Rasmalai to Red Velvet — we serve it all!</strong>
                        </p>

                        <div className="space-y-3">
                            {[
                                { icon: <Clock size={16} />, label: "HOURS", value: "Open Daily" },
                                { icon: <Phone size={16} />, label: "CALL", value: "+91 94596-11012 / 98822-45733" },
                                { icon: <MapPin size={16} />, label: "LOCATION", value: "Lambloo Road, Baru, Hamirpur (H.P)" },
                            ].map((row) => (
                                <div key={row.label} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white">
                                    <div className="w-9 h-9 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center shrink-0">{row.icon}</div>
                                    <div>
                                        <p className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">{row.label}</p>
                                        <p className="text-sm font-semibold text-gray-900">{row.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AnimateSection>
                </div>
            </section>

            <Footer />
            <FloatingAction />
        </div>
    );
};

export default AboutPage;
