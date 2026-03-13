const offers = [
    {
        name: "Special Bhajji (1kg)",
        image: "/bhaji.png",
        whatsappMsg: "Hi%2C%20I%20want%20to%20order%20Bhajji%201kg",
    },
    {
        name: "Bhajji (1kg)",
        image: "/spbhaaji.png",
        whatsappMsg: "Hi%2C%20I%20want%20to%20order%20Special%20Bhajji%201kg",
    },
    {
        name: "Assorted Sweets We Offer",
        image: "/sweet.png",
        isViewOnly: true,
    },
    {
        name: "Sweets & Snacks Rate",
        image: "/rate.png",
        isViewOnly: true,
    },
];

import { motion } from "framer-motion";

const SpecialOffer = () => {
    return (
        <section className="relative py-20 px-4 overflow-hidden">
            {/* Enhanced SVG Background Pattern */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-b from-orange-50 via-amber-100/30 to-white" />
                <svg
                    className="absolute inset-0 w-full h-full opacity-[0.08]"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <pattern
                            id="offerPattern"
                            x="0"
                            y="0"
                            width="100"
                            height="100"
                            patternUnits="userSpaceOnUse"
                        >
                            <path d="M50 5 L60 15 L50 25 L40 15 Z" fill="#c2410c" />
                            <circle cx="20" cy="50" r="2" fill="#ea580c" />
                            <circle cx="80" cy="50" r="2" fill="#ea580c" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#offerPattern)" />
                </svg>

                {/* Decorative Blobs */}
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.4, 0.3],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-200/40 rounded-full blur-[100px]"
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#4a0e0e] mb-4 tracking-tight">
                        ✨ Our Specialities
                    </h2>
                    <div className="h-1 w-20 bg-orange-500 mx-auto rounded-full mb-6" />
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {offers.map((offer, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="flex flex-col items-center group"
                        >
                            {/* Image Container - No card background */}
                            <motion.div
                                whileHover={{ y: -15 }}
                                className="relative aspect-square w-full mb-8"
                            >
                                <div className="absolute inset-0 bg-orange-100 rounded-full scale-90 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                                <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-2xl group-hover:shadow-[0_20px_50px_rgba(234,88,12,0.3)] transition-all duration-500">
                                    <img
                                        src={offer.image}
                                        alt={offer.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                                    />
                                    {!offer.isViewOnly && (
                                        <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-widest">
                                            Special
                                        </div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Info directly on background */}
                            <h3 className="text-2xl font-bold text-[#4a0e0e] mb-6 text-center group-hover:text-orange-600 transition-colors">
                                {offer.name}
                            </h3>

                            {!offer.isViewOnly && (
                                <motion.a
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    href={`https://wa.me/9459611012?text=${offer.whatsappMsg}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-[#4a0e0e] text-white font-bold py-3.5 px-8 rounded-full shadow-xl hover:shadow-orange-900/20 transition-all duration-300 group/btn"
                                >
                                    Order Now
                                    <span className="group-hover/btn:translate-x-1 transition-transform">🛒</span>
                                </motion.a>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SpecialOffer;
