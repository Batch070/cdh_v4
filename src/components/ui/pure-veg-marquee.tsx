import { motion } from "framer-motion";

const stripes = [
    { text: "100% Pure Veg", color: "text-green-700" },
    { text: "Premium Quality", color: "text-gray-800" },
    { text: "Freshly Prepared", color: "text-gray-800" },
    { text: "Authentic Taste", color: "text-gray-800" },
];

const PureVegMarquee = () => {
    // Triple the array to ensure smooth infinite scrolling without gaps
    const doubledStripes = [...stripes, ...stripes, ...stripes, ...stripes];

    return (
        <div className="bg-[#f0fdf4] overflow-hidden py-3 flex items-center w-full border-y border-green-200 shadow-sm relative z-20">
            <motion.div
                className="flex items-center gap-0 whitespace-nowrap"
                animate={{
                    x: ["0%", "-50%"],
                }}
                transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                }}
            >
                {doubledStripes.map((item, i) => (
                    <div key={i} className={`flex items-center gap-3 px-8 text-xs md:text-sm font-bold uppercase tracking-[0.15em] ${item.color}`}>
                        <span className="text-sm leading-none text-green-600">🌿</span>
                        <span>{item.text}</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default PureVegMarquee;
