import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import { AnimateSection } from "@/lib/animations";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const allImages = [
    { src: "/cat-indian.png", label: "Indian Street Food" },
    { src: "/cat-beverages.png", label: "Hot & Cold Beverages" },
    { src: "/cat-burger.png", label: "Burgers & Sandwiches" },
    { src: "/cat-sweets.png", label: "Traditional Sweets" },
    { src: "/cat-appetizer.png", label: "Appetizers" },
    { src: "/cat-bakery.png", label: "Bakery & Cakes" },
    { src: "/cat-shakes.png", label: "Rich Shakes" },
    { src: "/cat-noodle.png", label: "Noodles & Comfort" },
    { src: "/cat-soup.png", label: "Warm Soups" },
];

const GalleryPage = () => {
    return (
        <div className="min-h-screen font-sans bg-cream-50 bg-grid">
            <Navbar transparent={false} />

            {/* Hero */}
            <section className="relative text-white h-[60vh] min-h-[500px] flex items-center justify-center px-6 overflow-hidden">
                <img
                    src="/story-bg.png"
                    alt="Gallery hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,200,0,0.05)_0%,transparent_70%)]" />
                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center pt-24 text-center">
                    <AnimateSection>
                        <p className="text-yellow-300 text-xs font-bold tracking-[0.3em] uppercase mb-4 drop-shadow-md">Visual Stories</p>
                        <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 tracking-tight text-white drop-shadow-lg">Our Gallery</h1>
                        <p className="text-white/90 font-serif italic text-xl max-w-lg mx-auto drop-shadow-md">Every sweet crafted with love. Every dish made to perfection.</p>
                    </AnimateSection>
                </div>
            </section>

            <MarqueeStripe />

            {/* Grid Gallery */}
            <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {allImages.map((img, i) => (
                        <motion.div
                            key={i}
                            className={`relative rounded-3xl overflow-hidden group cursor-pointer ${
                                i === 0 ? "md:col-span-2 md:row-span-2 h-[350px] md:h-[500px]" : "h-[240px]"
                            }`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <img
                                src={img.src}
                                alt={img.label}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                <div className="flex items-center gap-2 text-white">
                                    <Camera size={14} className="text-yellow-300" />
                                    <span className="font-bold text-sm tracking-wider">{img.label}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <Footer />
            <FloatingAction />
        </div>
    );
};

export default GalleryPage;
