import { cn } from "@/lib/utils";
import { Users, Star, Dessert, PartyPopper } from "lucide-react";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";

const Deals = () => {
    return (
        <section className="py-24 bg-[#f8f9f6] px-6 font-sans">
            <div className="max-w-6xl mx-auto">
                <AnimateSection className="text-center mb-16 flex flex-col items-center">
                    <div className="px-4 py-1.5 rounded-full bg-cafegreen-100 text-cafegreen-800 text-xs font-bold tracking-wider mb-6 border border-cafegreen-200 uppercase inline-flex items-center gap-2">
                        ✨ Limited Time Offers
                    </div>
                    <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">Today's Best Deals</h2>
                    <p className="text-gray-500 max-w-md mx-auto text-sm">
                        Exclusive combos crafted to give you the finest Belgian experience at prices that make every visit special.
                    </p>
                </AnimateSection>

                <AnimateStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <AnimateItem><DealCard tag="For Couples" price="149" title="Couple Combo" items={["Meal", "Dessert", "Drinks"]} description="Perfect for two — share the joy of rich Belgian flavours together" icon={<Users size={14} />} /></AnimateItem>
                    <AnimateItem><DealCard tag="Best Value" price="399" title="Single Meal Deal" items={["Snack", "Drink", "Pastry"]} description="Wallet-friendly quick bite with that unmistakable Belgian taste" isActive icon={<Star size={14} />} /></AnimateItem>
                    <AnimateItem><DealCard tag="Sweet Lovers" price="499" title="Sweets Combo" items={["Pastries", "Sweets Mix"]} description="A paradise for dessert lovers — indulge in our finest Belgian sweets" icon={<Dessert size={14} />} /></AnimateItem>
                    <AnimateItem><DealCard tag="Party Special" price="199" title="Pizza Party Combo" items={["Medium Pizza", "Calzone", "Drinks"]} description="A great party starter — the perfect sharing platter for any occasion" icon={<PartyPopper size={14} />} /></AnimateItem>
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
            "rounded-3xl p-8 border flex flex-col h-full transition-all duration-300 hover:-translate-y-1",
            isActive
                ? "bg-cafegreen-800 text-white border-cafegreen-900 shadow-xl shadow-cafegreen-900/10 scale-105 z-10"
                : "bg-white text-gray-900 border-gray-200 hover:shadow-lg"
        )}>
            <div className={cn(
                "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase mb-8 self-start",
                isActive ? "bg-white/20 text-white border border-white/10" : "bg-cafegreen-50 text-cafegreen-800 border border-cafegreen-100"
            )}>
                {icon}
                {tag}
            </div>

            <div className="mb-2 flex items-start gap-1">
                <span className={cn("text-3xl font-serif font-bold mt-1", isActive ? "text-white/80" : "text-cafegreen-800")}>₹</span>
                <span className="text-6xl font-serif font-bold tracking-tighter">{price}</span>
            </div>

            <h3 className={cn("text-xl font-serif font-bold mb-6", isActive ? "text-white" : "text-gray-900")}>{title}</h3>

            <div className={cn("h-px w-full mb-6", isActive ? "bg-white/20" : "bg-gray-100")} />

            <div className="flex flex-wrap gap-2 mb-6">
                {items.map((item, i) => (
                    <span key={i} className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase",
                        isActive ? "bg-white/10 text-white border-white/20 border" : "bg-cafegreen-50 border border-cafegreen-100 text-cafegreen-700"
                    )}>{item}</span>
                ))}
            </div>

            <p className={cn("text-sm leading-relaxed mt-auto", isActive ? "text-white/80" : "text-gray-500")}>
                {description}
            </p>
        </div>
    );
}
