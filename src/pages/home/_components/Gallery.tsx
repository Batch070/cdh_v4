import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimateSection } from "@/lib/animations";


const allImages = [
    "/cat-sweets.png",
    "/cat-indian.png",
    "/cat-burger.png",
    "/cat-bakery.png",
    "/cat-appetizer.png",
    "/cat-noodle.png",
    "/cat-shakes.png",
    "/cat-soup.png",
    "/cat-beverages.png",
];

// Triplicate for seamless infinite loop
const row1 = [...allImages, ...allImages, ...allImages];
const row2 = [...allImages.slice(3), ...allImages.slice(3), ...allImages.slice(3)];

const Gallery = () => {
    return (
        <section className="py-16 md:py-24 bg-cream-50 bg-grid overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-6 mb-8 md:mb-12">
                <AnimateSection>
                    <div className="text-center flex flex-col items-center">
                        <div className="px-4 py-1.5 rounded-full bg-yellow-50 text-yellow-700 text-[10px] md:text-xs font-bold tracking-wider mb-4 md:mb-6 border border-yellow-200 uppercase inline-flex items-center gap-2">
                            <Camera size={13} className="text-yellow-500" /> Sweet Gallery
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#4a0e0e] mb-3 md:mb-4 tracking-tight leading-tight">A Feast for the Eyes</h2>
                        <p className="text-gray-500 max-w-md mx-auto text-xs md:text-sm px-4">Every sweet crafted with love. Every dish made to perfection.</p>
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
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-[#4a0e0e] px-8 py-4 rounded-xl font-bold text-xs tracking-widest uppercase hover:from-yellow-300 hover:to-amber-400 transition-all hover:scale-105 shadow-lg shadow-yellow-500/20"
                >
                    View Full Gallery →
                </Link>
            </AnimateSection>
        </section>
    );
};

export default Gallery;
