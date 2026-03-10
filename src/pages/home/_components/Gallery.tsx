import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimateSection } from "@/lib/animations";


const allImages = [
    "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80",
];

// Triplicate for seamless infinite loop
const row1 = [...allImages, ...allImages, ...allImages];
const row2 = [...allImages.slice(3), ...allImages.slice(3), ...allImages.slice(3)];

const Gallery = () => {
    return (
        <section className="py-24 bg-[#f8f9f6] bg-grid overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-12">
                <AnimateSection>
                    <div className="text-center flex flex-col items-center">
                        <div className="px-4 py-1.5 rounded-full bg-cafegreen-50 text-cafegreen-800 text-xs font-bold tracking-wider mb-6 border border-cafegreen-100 uppercase inline-flex items-center gap-2">
                            <Camera size={13} className="text-cafegreen-600" /> Food Gallery
                        </div>
                        <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">A Feast for the Eyes</h2>
                        <p className="text-gray-500 max-w-md mx-auto text-sm">Every dish crafted with love. Every cup brewed to perfection.</p>
                    </div>
                </AnimateSection>
            </div>

            {/* Horizontal scroll strip 1: left-moving */}
            <div className="mb-5">
                <motion.div
                    className="flex gap-5 w-max"
                    animate={{ x: ["0%", "-33.33%"] }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                >
                    {row1.map((src, i) => (
                        <div
                            key={i}
                            className="relative w-72 h-52 md:w-96 md:h-64 rounded-3xl overflow-hidden shrink-0 group shadow-md"
                        >
                            <img
                                src={src}
                                alt={`Gallery ${i + 1}`}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Horizontal scroll strip 2: right-moving */}
            <div>
                <motion.div
                    className="flex gap-5 w-max"
                    animate={{ x: ["-33.33%", "0%"] }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                >
                    {row2.map((src, i) => (
                        <div
                            key={i}
                            className="relative w-72 h-52 md:w-80 md:h-56 rounded-3xl overflow-hidden shrink-0 group shadow-md"
                        >
                            <img
                                src={src}
                                alt={`Gallery ${i + 1}`}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                        </div>
                    ))}
                </motion.div>
            </div>

            <AnimateSection className="mt-16 text-center">
                <Link
                    to="/gallery"
                    className="inline-flex items-center gap-2 bg-cafegreen-800 text-white px-8 py-4 rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-cafegreen-700 transition-all hover:scale-105 shadow-lg shadow-cafegreen-900/20"
                >
                    View Full Gallery →
                </Link>
            </AnimateSection>
        </section>
    );
};

export default Gallery;
