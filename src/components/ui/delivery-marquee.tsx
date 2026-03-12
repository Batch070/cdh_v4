import { motion } from "framer-motion";

type StripeItem = 
  | { type: "text"; text: string; highlight: string; color: string }
  | { type: "image"; text: string; imgSrc: string; alt: string; imgClass: string; textColor: string };

const stripes: StripeItem[] = [
    { type: "text", text: "FREE DELIVERY WITHIN 3 KM", highlight: "(ON ORDERS ABOVE ₹499)", color: "text-[#16a34a]" },
    { type: "image", text: "AVAILABLE ON", imgSrc: "/zomato.png", alt: "Zomato", imgClass: "h-5 w-auto object-contain", textColor: "text-[#ef4444]" },
    { type: "image", text: "AVAILABLE ON", imgSrc: "/swiggy.png", alt: "Swiggy", imgClass: "h-6 w-auto object-contain", textColor: "text-[#f97316]" },
];

const DeliveryMarquee = () => {
    // Triple the array to ensure smooth infinite scrolling without gaps
    const doubledStripes = [...stripes, ...stripes, ...stripes, ...stripes];

    return (
        <div className="bg-white overflow-hidden py-3 flex items-center w-full border-y border-gray-100 shadow-sm relative z-20">
            <motion.div
                className="flex items-center gap-0 whitespace-nowrap"
                animate={{
                    x: ["0%", "-50%"],
                }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                }}
            >
                {doubledStripes.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 px-8 text-[11px] sm:text-xs md:text-sm font-black uppercase tracking-widest text-[#1e293b]">
                        <span className="text-yellow-400">✦</span>
                        
                        {item.type === "text" ? (
                            <div className="flex items-center gap-2">
                                <span>{item.text}</span>
                                <span className={item.color}>{item.highlight}</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span>{item.text}</span>
                                <div className="flex items-center gap-1.5 ml-1">
                                    <img src={item.imgSrc} alt={item.alt} className={item.imgClass} />
                                    <span className={item.textColor}>{item.alt}</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default DeliveryMarquee;
