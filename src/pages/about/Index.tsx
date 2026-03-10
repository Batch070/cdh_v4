import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";
import { Clock, Phone, MapPin, Coffee, Star, Users, Heart } from "lucide-react";

const stats = [
    { value: "100+", label: "Menu Items", icon: <Coffee size={20} /> },
    { value: "7", label: "Days a Week", icon: <Star size={20} /> },
    { value: "12h", label: "Daily Hours", icon: <Clock size={20} /> },
    { value: "5★", label: "Rating", icon: <Heart size={20} /> },
];

const AboutPage = () => {
    return (
        <div className="min-h-screen font-sans bg-[#f8f9f6] bg-grid">
            <Navbar transparent={false} />

            {/* Hero */}
            <section className="relative text-white py-40 px-6 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1600"
                    alt="Belgium Café"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-[#1a110e]" />
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <AnimateSection>
                        <p className="text-cafegreen-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Story</p>
                        <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6">About Us</h1>
                        <p className="text-white/70 text-lg max-w-xl mx-auto">
                            Hamirpur's most beloved café — where every visit is an experience.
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
                            <div className="text-cafegreen-700 flex justify-center mb-3">{s.icon}</div>
                            <div className="text-4xl font-serif font-bold text-cafegreen-800 mb-1">{s.value}</div>
                            <div className="text-xs font-bold tracking-widest text-gray-400 uppercase">{s.label}</div>
                        </AnimateItem>
                    ))}
                </AnimateStagger>
            </section>

            {/* Story text */}
            <section className="py-16 px-6 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <AnimateSection variant="fadeLeft">
                        <div className="rounded-3xl overflow-hidden aspect-square shadow-2xl relative">
                            <img
                                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800"
                                alt="Belgium Café interior"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                    </AnimateSection>
                    <AnimateSection variant="fadeRight">
                        <p className="text-cafegreen-700 text-xs font-bold tracking-widest uppercase mb-4">★ Hamirpur, H.P.</p>
                        <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                            Hamirpur's Most <span className="text-cafegreen-700 italic font-light">Beloved</span> Café
                        </h2>
                        <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                            Belgium Café Hamirpur is the perfect spot for anyone who loves good coffee, great company, and a cozy vibe. Known for its rich Belgian-style flavours, the café offers freshly brewed coffees, delicious desserts, and tasty snacks.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed text-sm">
                            Whether you are working, chilling with friends, or simply taking a break, Belgium Café gives you a warm and welcoming atmosphere. <strong className="text-gray-900">It's not just a café — it's Hamirpur's favourite hangout!</strong>
                        </p>

                        <div className="space-y-3">
                            {[
                                { icon: <Clock size={16} />, label: "HOURS", value: "Mon–Sun: 10:00 AM – 10:00 PM" },
                                { icon: <Phone size={16} />, label: "CALL", value: "+91 97364 11919" },
                                { icon: <MapPin size={16} />, label: "LOCATION", value: "Hamirpur, Himachal Pradesh" },
                            ].map((row) => (
                                <div key={row.label} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white">
                                    <div className="w-9 h-9 bg-cafegreen-50 text-cafegreen-700 rounded-full flex items-center justify-center shrink-0">{row.icon}</div>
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
