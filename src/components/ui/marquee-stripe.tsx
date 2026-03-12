import { motion } from "framer-motion";

const defaultStripes = [
    "Fresh Indian Sweets",
    "Bakery & Pastry",
    "Burgers & Sandwiches",
    "Momos & Noodles",
    "Shakes & Beverages",
    "Hamirpur, H.P.",
];

interface MarqueeStripeProps {
    items?: string[];
    direction?: "left" | "right";
    speed?: number;
    bgColor?: string;
    textColor?: string;
    dotColor?: string;
}

const MarqueeStripe = ({
    items = defaultStripes,
    direction = "left",
    speed = 35,
    bgColor = "bg-[#4a0e0e]",
    textColor = "text-white/80",
    dotColor = "text-yellow-300",
}: MarqueeStripeProps) => {
    const doubledStripes = [...items, ...items, ...items]; // Triple to avoid gaps

    return (
        <div className={`${bgColor} overflow-hidden py-3 flex items-center w-full border-y border-white/5`}>
            <motion.div
                className="flex items-center gap-0 whitespace-nowrap"
                animate={{
                    x: direction === "left" ? ["0%", "-33.33%"] : ["-33.33%", "0%"],
                }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                }}
            >
                {doubledStripes.map((text, i) => (
                    <div key={i} className={`flex items-center gap-4 px-6 text-[11px] font-bold uppercase tracking-[0.2em] ${textColor}`}>
                        <span className={`text-base leading-none ${dotColor}`}>✦</span>
                        <span>{text}</span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default MarqueeStripe;
