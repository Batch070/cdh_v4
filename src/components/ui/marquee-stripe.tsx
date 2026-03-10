import { motion } from "framer-motion";

const stripes = [
    "Freshly Brewed Coffees",
    "Belgian Waffles",
    "Home Delivery",
    "Open 7 Days",
    "Premium Quality",
    "Hamirpur, H.P.",
];

interface MarqueeStripeProps {
    direction?: "left" | "right";
    speed?: number;
    bgColor?: string;
    textColor?: string;
    dotColor?: string;
}

const MarqueeStripe = ({
    direction = "left",
    speed = 35,
    bgColor = "bg-[#1a3d24]",
    textColor = "text-white/80",
    dotColor = "text-cafegreen-400",
}: MarqueeStripeProps) => {
    const doubledStripes = [...stripes, ...stripes, ...stripes]; // Triple to avoid gaps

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
