import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import { AnimateSection } from "@/lib/animations";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const ContactPage = () => {
    return (
        <div className="min-h-screen font-sans bg-[#f8f9f6]">
            <Navbar transparent={false} />

            {/* Hero */}
            <section className="relative text-white py-40 px-6 text-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1600"
                    alt="Contact hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#1a110e]" />
                <AnimateSection className="relative z-10">
                    <p className="text-cafegreen-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Get In Touch</p>
                    <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6">Contact Us</h1>
                    <p className="text-white/70 text-lg max-w-md mx-auto">We'd love to hear from you. Reach out to us anytime.</p>
                </AnimateSection>
            </section>

            <MarqueeStripe />

            {/* Contact cards + form */}
            <section className="py-20 px-6 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                    {/* Info Cards */}
                    <AnimateSection variant="fadeLeft">
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Reach Us</h2>
                        <div className="space-y-4">
                            {[
                                { icon: <Phone size={20} />, label: "CALL US", value: "+91 97364 11919", sub: "Mon–Sun, 10 AM – 10 PM" },
                                { icon: <MapPin size={20} />, label: "VISIT US", value: "Hamirpur, Himachal Pradesh", sub: "Directions on Google Maps" },
                                { icon: <Clock size={20} />, label: "OPEN HOURS", value: "10:00 AM – 10:00 PM", sub: "7 days a week" },
                                { icon: <Mail size={20} />, label: "EMAIL", value: "belgiumcafe@hamirpur.in", sub: "We respond within 24 hours" },
                            ].map((row) => (
                                <div key={row.label} className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                                    <div className="w-11 h-11 bg-cafegreen-50 text-cafegreen-700 group-hover:bg-cafegreen-700 group-hover:text-white rounded-xl flex items-center justify-center shrink-0 transition-colors">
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
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Send A Message</h2>
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Name</label>
                                    <input type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-cafegreen-400 focus:border-transparent transition-all" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Phone</label>
                                    <input type="tel" placeholder="+91 …" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-cafegreen-400 focus:border-transparent transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Subject</label>
                                <input type="text" placeholder="Table booking, etc." className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-cafegreen-400 focus:border-transparent transition-all" />
                            </div>
                            <div>
                                <label className="text-[10px] font-bold tracking-widest text-gray-500 uppercase block mb-2">Message</label>
                                <textarea rows={5} placeholder="Your message…" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-cafegreen-400 focus:border-transparent resize-none transition-all" />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-cafegreen-800 text-white py-4 rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-cafegreen-700 transition-colors hover:scale-[1.02] active:scale-100 shadow-lg shadow-cafegreen-900/20"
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
