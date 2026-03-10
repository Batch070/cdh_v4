import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import { AnimateSection } from "@/lib/animations";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const allImages = [
    { src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80", label: "Artisan Coffee" },
    { src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80", label: "Belgian Waffle" },
    { src: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80", label: "Pastries" },
    { src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80", label: "Cold Brew" },
    { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80", label: "Latte Art" },
    { src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80", label: "Pour Over" },
    { src: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&q=80", label: "Cafe Snack" },
    { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80", label: "Food Platter" },
    { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80", label: "Ambiance" },
];

const GalleryPage = () => {
    return (
        <div className="min-h-screen font-sans bg-[#f8f9f6] bg-grid">
            <Navbar transparent={false} />

            {/* Hero */}
            <section className="relative text-white py-40 px-6 text-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1600"
                    alt="Gallery hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Overlay fading to cream */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-[#f8f9f6]" />
                <AnimateSection className="relative z-10">
                    <p className="text-cafegreen-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Visual Stories</p>
                    <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6">Food Gallery</h1>
                    <p className="text-white/70 text-lg max-w-md mx-auto">Every dish crafted with love. Every cup brewed to perfection.</p>
                </AnimateSection>
            </section>

            <MarqueeStripe />

            {/* Grid Gallery */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {allImages.map((img, i) => (
                        <motion.div
                            key={i}
                            className={`relative rounded-3xl overflow-hidden group cursor-pointer ${i === 0 ? "md:col-span-2 md:row-span-2" : ""
                                }`}
                            style={{ height: i === 0 ? "500px" : "240px" }}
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
                                    <Camera size={14} className="text-cafegreen-300" />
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
