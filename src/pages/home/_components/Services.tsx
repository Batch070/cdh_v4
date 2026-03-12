import { Utensils, ShoppingBag, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";

const Services = () => {
    return (
        <section className="py-24 bg-cream-50 bg-grid px-6 font-sans">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <AnimateSection className="text-center mb-16 flex flex-col items-center">
                    <div className="px-4 py-1.5 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold tracking-wider mb-6 border border-yellow-200 uppercase inline-flex items-center gap-2">
                        ⚡ How We Serve You
                    </div>
                    <h2 className="text-5xl font-serif font-bold text-[#4a0e0e] mb-4">Our Services</h2>
                    <p className="text-gray-500 max-w-md mx-auto text-sm">
                        Whether you want to dine with us, take home, or get it delivered — enjoy the authentic taste of Chhotu di Hatti.
                    </p>
                </AnimateSection>

                {/* Cards container */}
                <AnimateStagger className="flex flex-nowrap md:grid md:grid-cols-3 gap-6 overflow-x-auto py-4 pb-8 snap-x snap-mandatory hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
                    <AnimateItem className="shrink-0 w-[85vw] md:w-auto snap-center">
                        <ServiceCard
                            title="Dine In"
                            description="Visit our shop on Lambloo Road and enjoy freshly prepared sweets, snacks and meals in a comfortable setting."
                            icon={<Utensils className="w-6 h-6 text-yellow-600" />}
                            tag="Most Popular"
                            features={["Fresh sweets counter", "Comfortable seating", "Full menu experience", "Family-friendly atmosphere"]}
                        />
                    </AnimateItem>
                    <AnimateItem className="shrink-0 w-[85vw] md:w-auto snap-center">
                        <ServiceCard
                            title="Take Away"
                            description="Get your favourite sweets, cakes and snacks packed fresh and ready to go. Perfect for gifting or enjoying at home."
                            icon={<ShoppingBag className="w-6 h-6 text-white" />}
                            tag="Quick & Easy"
                            isActive
                            features={["Festival gift packing", "Fresh & secure packaging", "Bulk order discounts", "Call ahead to place order"]}
                        />
                    </AnimateItem>
                    <AnimateItem className="shrink-0 w-[85vw] md:w-auto snap-center">
                        <ServiceCard
                            title="Home Delivery"
                            description="Can't visit us? We deliver our signature sweets and bakery items right to your doorstep in Hamirpur."
                            icon={<Truck className="w-6 h-6 text-yellow-600" />}
                            tag="Delivered To You"
                            features={[
                                "Delivered fresh & hot",
                                <a href="https://www.zomato.com/hamirpur/chhotu-di-hatti-hamirpur-locality/order" target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:text-yellow-700 font-bold underline decoration-yellow-600/30 underline-offset-2">Order on Zomato</a>,
                                <a href="https://www.swiggy.com/city/hamirpur/chhotu-di-hatti-baru-hamirpur-central-rest911953" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 font-bold underline decoration-orange-600/30 underline-offset-2">Order on Swiggy</a>,
                                "Call directly to place order"
                            ]}
                        />
                    </AnimateItem>
                </AnimateStagger>

            </div>
        </section>
    );
};

export default Services;

interface ServiceCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    tag: string;
    features: React.ReactNode[];
    isActive?: boolean;
}

function ServiceCard({ title, description, icon, tag, features, isActive = false }: ServiceCardProps) {
    return (
        <div className={cn(
            "rounded-3xl p-6 lg:p-8 flex flex-col h-full border transition-all duration-300 hover:-translate-y-1",
            isActive
                ? "bg-gradient-to-br from-yellow-500 via-amber-500 to-[#8b2020] text-white border-yellow-600 shadow-xl shadow-yellow-900/10 scale-[1.02] z-10"
                : "bg-white text-gray-800 border-gray-100 shadow-sm hover:shadow-md"
        )}>
            <div className="mb-8">
                <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase inline-block mb-6",
                    isActive ? "bg-white/20 text-white" : "bg-yellow-50 text-yellow-700 border border-yellow-200"
                )}>
                    {tag}
                </span>
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6", isActive ? "bg-white/20" : "bg-yellow-50")}>
                    {icon}
                </div>
                <h3 className={cn("text-2xl font-serif font-bold mb-4", isActive ? "text-white" : "text-[#4a0e0e]")}>
                    {title}
                </h3>
                <p className={cn("text-sm leading-relaxed", isActive ? "text-white/90" : "text-gray-600")}>
                    {description}
                </p>
            </div>

            <div className="mt-auto">
                <div className={cn("h-px w-full mb-6", isActive ? "bg-white/20" : "bg-gray-100")} />
                <ul className="space-y-3 mb-8">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm">
                            <svg className={cn("w-4 h-4 shrink-0", isActive ? "text-yellow-200" : "text-yellow-500")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className={cn(isActive ? "text-white/90" : "text-gray-600")}>{feature}</span>
                        </li>
                    ))}
                </ul>

            </div>
        </div>
    );
}
