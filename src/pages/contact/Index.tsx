import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import { AnimateSection } from "@/lib/animations";
import { Phone, MapPin, Clock } from "lucide-react";

const ContactPage = () => {
    return (
        <div className="min-h-screen font-sans bg-cream-50">
            <Navbar transparent={false} />

            {/* Hero */}
            <section className="relative text-white h-[60vh] min-h-[500px] flex items-center justify-center px-6 overflow-hidden">
                <img
                    src="/hero-bg.png"
                    alt="Contact hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,200,0,0.05)_0%,transparent_70%)]" />
                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center pt-24 text-center">
                    <AnimateSection>
                        <p className="text-yellow-300 text-xs font-bold tracking-[0.3em] uppercase mb-4 drop-shadow-md">Get In Touch</p>
                        <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tight text-white drop-shadow-lg">Contact Us</h1>
                        <p className="text-white/90 font-serif italic text-xl max-w-lg mx-auto drop-shadow-md">We'd love to hear from you. Reach out to us anytime.</p>
                    </AnimateSection>
                </div>
            </section>

            <MarqueeStripe />

            {/* Contact cards + form */}
            <section className="py-20 px-6 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Info Cards */}
                    <AnimateSection variant="fadeLeft">
                        <h2 className="text-3xl font-serif font-bold text-[#4a0e0e] mb-8">Reach Us</h2>
                        <div className="space-y-4">
                            {[
                                { icon: <Phone size={20} />, label: "CALL US", value: "+91 94596-11012", sub: "Primary Contact" },
                                { icon: <Phone size={20} />, label: "ALSO REACH US AT", value: "+91 98822-45733", sub: "+91 70183-11994" },
                                { icon: <MapPin size={20} />, label: "VISIT US", value: "Lambloo Road, Baru, Hamirpur (H.P)", sub: "Find us on Google Maps" },
                                { icon: <Clock size={20} />, label: "OPEN HOURS", value: "Open Daily", sub: "7 days a week" },
                            ].map((row) => (
                                <div key={row.label} className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                                    <div className="w-11 h-11 bg-yellow-50 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white rounded-xl flex items-center justify-center shrink-0 transition-colors">
                                        {row.icon}
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold tracking-widest text-gray-400 uppercase mb-0.5">{row.label}</p>
                                        <p className="font-bold text-gray-900">{row.value}</p>
                                        <p className="text-gray-500 text-xs mt-0.5">{row.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AnimateSection>

                    {/* Contact Form */}
                    <AnimateSection variant="fadeRight">
                        <h2 className="text-3xl font-serif font-bold text-[#4a0e0e] mb-8">Send A Message</h2>
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Name</label>
                                    <input type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Phone</label>
                                    <input type="tel" placeholder="+91 …" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Subject</label>
                                <input type="text" placeholder="Bulk order, cake booking, etc." className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Message</label>
                                <textarea rows={5} placeholder="Your message…" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none transition-all" />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-[#4a0e0e] py-4 rounded-xl font-bold text-xs tracking-widest uppercase hover:from-yellow-300 hover:to-amber-400 transition-colors hover:scale-[1.02] active:scale-100 shadow-lg shadow-yellow-500/20"
                            >
                                Send Message →
                            </button>
                        </form>
                    </AnimateSection>
                </div>
            </section>

            <Footer />
            <FloatingAction />
        </div>
    );
};

export default ContactPage;
