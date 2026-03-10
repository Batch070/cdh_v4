import { Utensils, ShoppingBag, Truck, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";

const Services = () => {
    return (
        <section className="py-24 bg-[#f8f9f6] bg-grid px-6 font-sans">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <AnimateSection className="text-center mb-16 flex flex-col items-center">
                    <div className="px-4 py-1.5 rounded-full bg-cafegreen-100 text-cafegreen-800 text-xs font-bold tracking-wider mb-6 border border-cafegreen-200 uppercase inline-flex items-center gap-2">
                        ⚡ How We Serve You
                    </div>
                    <h2 className="text-5xl font-serif font-bold text-cafegreen-900 mb-4">Our Services</h2>
                    <p className="text-gray-500 max-w-md mx-auto text-sm">
                        However you prefer to enjoy your Belgian experience — we make it effortless.
                    </p>
                </AnimateSection>

                {/* Cards container */}
                <AnimateStagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <AnimateItem>
                        <ServiceCard
                            title="Dine In"
                            description="Soak in the full Belgium Café ambiance. Experience freshly prepared food in our warm, welcoming atmosphere with comfortable seating."
                            icon={<Utensils className="w-6 h-6 text-cafegreen-700" />}
                            tag="Most Popular"
                            features={["Cozy seating for all group sizes", "Full menu experience", "Premium café ambiance", "Table reservations accepted"]}
                        />
                    </AnimateItem>
                    <AnimateItem>
                        <ServiceCard
                            title="Take Away"
                            description="Get your favourite Belgian treats packed fresh and ready to go. Perfect for busy days when you want great food on the move."
                            icon={<ShoppingBag className="w-6 h-6 text-white" />}
                            tag="Quick & Easy"
                            isActive
                            features={["Fresh, secure packaging", "Quick 10-minute service", "Full menu available", "Call ahead to prep your order"]}
                        />
                    </AnimateItem>
                    <AnimateItem>
                        <ServiceCard
                            title="Home Delivery"
                            description="Enjoy Belgium Café's signature flavours from the comfort of your home. We bring the café experience right to your doorstep."
                            icon={<Truck className="w-6 h-6 text-cafegreen-700" />}
                            tag="Delivered To You"
                            features={["Delivered fresh & hot", "Select menu items", "Contactless delivery option", "Call to place order"]}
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
    features: string[];
    isActive?: boolean;
}

function ServiceCard({ title, description, icon, tag, features, isActive = false }: ServiceCardProps) {
    return (
        <div className={cn(
            "rounded-3xl p-8 flex flex-col h-full border transition-all duration-300 hover:-translate-y-1",
            isActive
                ? "bg-cafegreen-800 text-white border-cafegreen-900 shadow-xl shadow-cafegreen-900/10 scale-[1.02] z-10"
                : "bg-white text-gray-800 border-gray-100 shadow-sm hover:shadow-md"
        )}>
            <div className="mb-8">
                <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase inline-block mb-6",
                    isActive ? "bg-white/20 text-white" : "bg-cafegreen-50 text-cafegreen-800 border border-cafegreen-100"
                )}>
                    {tag}
                </span>
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6", isActive ? "bg-white/20" : "bg-cafegreen-50")}>
                    {icon}
                </div>
                <h3 className={cn("text-2xl font-serif font-bold mb-4", isActive ? "text-white" : "text-cafegreen-900")}>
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
                            <svg className={cn("w-4 h-4 shrink-0", isActive ? "text-cafegreen-300" : "text-cafegreen-600")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className={cn(isActive ? "text-white/90" : "text-gray-600")}>{feature}</span>
                        </li>
                    ))}
                </ul>
                <button className={cn(
                    "flex items-center gap-2 text-xs font-bold tracking-widest uppercase group transition-colors",
                    isActive ? "text-white hover:text-cafegreen-200" : "text-cafegreen-800 hover:text-cafegreen-600"
                )}>
                    LEARN MORE <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
            </div>
        </div>
    );
}
