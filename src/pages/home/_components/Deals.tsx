import { cn } from "@/lib/utils";
import { Cake, Star, Cookie, PartyPopper } from "lucide-react";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";

const fastFoodPattern = `data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23ea580c' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round' opacity='0.3'%3E%3C!-- Burger --%3E%3Cpath d='M20 50 A 15 10 0 0 1 50 50 L 50 55 L 20 55 Z'/%3E%3Cpath d='M20 55 L 50 55' stroke-dasharray='2 2'/%3E%3Cpath d='M20 60 L 50 60'/%3E%3Cpath d='M20 65 L 50 65'/%3E%3Cpath d='M20 65 L 20 70 A 5 5 0 0 0 25 75 L 45 75 A 5 5 0 0 0 50 70 L 50 65'/%3E%3C!-- Drink --%3E%3Cpath d='M80 30 L 90 30 L 88 60 L 82 60 Z'/%3E%3Cpath d='M85 30 L 85 20'/%3E%3Cpath d='M80 40 L 90 40'/%3E%3Cpath d='M82 60 L 88 60'/%3E%3C!-- Pizza slice --%3E%3Cpath d='M140 30 L 170 80 A 15 15 0 0 1 120 70 Z'/%3E%3Ccircle cx='140' cy='55' r='3'/%3E%3Ccircle cx='150' cy='65' r='3'/%3E%3Ccircle cx='130' cy='65' r='3'/%3E%3C!-- Avocado --%3E%3Cpath d='M160 120 C 160 100 180 100 180 120 C 180 140 160 140 160 120 Z'/%3E%3Ccircle cx='170' cy='125' r='5' fill='%23ea580c'/%3E%3C!-- Dots and Squiggles --%3E%3Cpath d='M30 120 Q 40 100 50 120 T 70 120'/%3E%3Ccircle cx='100' cy='120' r='10'/%3E%3Cpath d='M95 120 L 105 120 M100 115 L 100 125'/%3E%3Cpath d='M30 150 Q 40 170 50 150 T 70 150'/%3E%3C!-- Replicate and offset --%3E%3Cg transform='translate(100, 100)'%3E%3Cpath d='M20 50 A 15 10 0 0 1 50 50 L 50 55 L 20 55 Z'/%3E%3Cpath d='M20 55 L 50 55' stroke-dasharray='2 2'/%3E%3Cpath d='M20 60 L 50 60'/%3E%3Cpath d='M20 65 L 50 65'/%3E%3Cpath d='M20 65 L 20 70 A 5 5 0 0 0 25 75 L 45 75 A 5 5 0 0 0 50 70 L 50 65'/%3E%3C/g%3E%3Cg transform='translate(-60, 100)'%3E%3Cpath d='M140 30 L 170 80 A 15 15 0 0 1 120 70 Z'/%3E%3Ccircle cx='140' cy='55' r='3'/%3E%3Ccircle cx='150' cy='65' r='3'/%3E%3Ccircle cx='130' cy='65' r='3'/%3E%3C/g%3E%3Cg transform='translate(10, -50)'%3E%3Cpath d='M80 130 L 90 130 L 88 160 L 82 160 Z'/%3E%3Cpath d='M85 130 L 85 120'/%3E%3Cpath d='M80 140 L 90 140'/%3E%3Cpath d='M82 160 L 88 160'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E`;

const Deals = () => {
    return (
        <section className="py-24 bg-cream-50 px-6 font-sans relative overflow-hidden">
            {/* Custom SVG Fast Food Outline Background Pattern */}
            <div 
                className="absolute inset-0 z-0 pointer-events-none opacity-20 mix-blend-multiply"
                style={{ 
                    backgroundImage: `url("${fastFoodPattern}")`,
                    backgroundSize: '250px 250px'
                }}
            />
            <div className="max-w-6xl mx-auto relative z-10">
                <AnimateSection className="text-center mb-16 flex flex-col items-center">
                    <div className="px-4 py-1.5 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold tracking-wider mb-6 border border-yellow-200 uppercase inline-flex items-center gap-2">
                        ✨ Special Combos
                    </div>
                    <h2 className="text-5xl font-serif font-bold text-[#4a0e0e] mb-4 tracking-tight">Featured Specialities</h2>
                    <p className="text-gray-500 max-w-md mx-auto text-sm">
                        Our most popular items — freshly made every day with the finest ingredients and decades of experience.
                    </p>
                </AnimateSection>

                <AnimateStagger className="flex flex-nowrap md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pt-4 pb-8 snap-x snap-mandatory hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
                    <AnimateItem className="shrink-0 w-[85vw] md:w-auto snap-center"><DealCard tag="Best Seller" price="40" title="Gulab Jamun" items={["2 pcs", "Fresh"]} description="Soft, melt-in-mouth gulab jamuns soaked in rose-scented sugar syrup" icon={<Star size={14} />} /></AnimateItem>
                    <AnimateItem className="shrink-0 w-[85vw] md:w-auto snap-center"><DealCard tag="Signature" price="90" title="Rasmalai" items={["2 pcs", "Premium"]} description="Creamy, rich rasmalai made with pure milk — our crown jewel" isActive icon={<Cake size={14} />} /></AnimateItem>
                    <AnimateItem className="shrink-0 w-[85vw] md:w-auto snap-center"><DealCard tag="Hot Favourite" price="70" title="Chhole Bhature" items={["2 Bhature", "Chhole"]} description="Crispy fluffy bhature served with spicy chhole — a classic combination" icon={<Cookie size={14} />} /></AnimateItem>
                    <AnimateItem className="shrink-0 w-[85vw] md:w-auto snap-center"><DealCard tag="Party Pick" price="400" title="Cakes" items={["Half Kg", "Multi-flavour"]} description="Freshly baked cakes in Vanilla, Chocolate, Strawberry & more flavours" icon={<PartyPopper size={14} />} /></AnimateItem>
                </AnimateStagger>
            </div>
        </section>
    );
};

export default Deals;

interface DealCardProps {
    tag: string;
    price: string;
    title: string;
    items: string[];
    description: string;
    isActive?: boolean;
    icon: React.ReactNode;
}

function DealCard({ tag, price, title, items, description, isActive = false, icon }: DealCardProps) {
    return (
        <div className={cn(
            "rounded-3xl p-6 md:p-8 border flex flex-col h-full transition-all duration-300 hover:-translate-y-1",
            isActive
                ? "bg-gradient-to-br from-yellow-500 via-amber-500 to-[#8b2020] text-white border-yellow-600 shadow-xl shadow-yellow-900/10 scale-[1.02] z-10"
                : "bg-white text-gray-900 border-gray-200 hover:shadow-lg"
        )}>
            <div className={cn(
                "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-8 self-start",
                isActive ? "bg-white/20 text-white border border-white/10" : "bg-yellow-50 text-yellow-700 border border-yellow-200"
            )}>
                {icon}
                {tag}
            </div>

            <div className="mb-2 flex items-start gap-1">
                <span className={cn("text-2xl md:text-3xl font-serif font-bold mt-1", isActive ? "text-white/80" : "text-yellow-600")}>₹</span>
                <span className="text-5xl md:text-6xl font-serif font-bold tracking-tighter">{price}</span>
            </div>

            <h3 className={cn("text-xl md:text-2xl font-serif font-bold mb-6", isActive ? "text-white" : "text-[#4a0e0e]")}>{title}</h3>

            <div className={cn("h-px w-full mb-6", isActive ? "bg-white/20" : "bg-gray-100")} />

            <div className="flex flex-wrap gap-2 mb-6">
                {items.map((item, i) => (
                    <span key={i} className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase",
                        isActive ? "bg-white/10 text-white border-white/20 border" : "bg-yellow-50 border border-yellow-200 text-yellow-700"
                    )}>{item}</span>
                ))}
            </div>

            <p className={cn("text-sm leading-relaxed mt-auto", isActive ? "text-white/80" : "text-gray-500")}>
                {description}
            </p>
        </div>
    );
}
