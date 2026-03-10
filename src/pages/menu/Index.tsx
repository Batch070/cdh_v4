import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";

const menuCategories = [
    {
        name: "Coffees & Brews",
        items: [
            { name: "Belgian Latte", price: "₹149", desc: "Rich espresso with steamed milk, Belgian style." },
            { name: "Cold Brew", price: "₹129", desc: "Slow-brewed for 12 hours, served chilled over ice." },
            { name: "Cappuccino", price: "₹119", desc: "Classic espresso, steamed milk and foam." },
            { name: "Café Mocha", price: "₹159", desc: "Espresso blended with chocolate and milk." },
        ],
        bg: "bg-amber-50",
        accent: "text-amber-800",
    },
    {
        name: "Belgian Waffles",
        items: [
            { name: "Classic Waffle", price: "₹199", desc: "Crispy golden waffle with maple syrup and butter." },
            { name: "Nutella Waffle", price: "₹249", desc: "Loaded with Nutella, banana and crushed nuts." },
            { name: "Berry Bliss Waffle", price: "₹239", desc: "Fresh strawberries and blueberries with cream." },
            { name: "Waffle Party Platter", price: "₹499", desc: "A platter of 4 waffles, perfect for sharing." },
        ],
        bg: "bg-rose-50",
        accent: "text-rose-800",
    },
    {
        name: "Snacks & Bites",
        items: [
            { name: "Cheese Toast", price: "₹89", desc: "Thick buttered toast with melted cheese." },
            { name: "Chocolate Croissant", price: "₹129", desc: "Flaky, buttery croissant with dark chocolate." },
            { name: "Bruschetta", price: "₹109", desc: "Toasted bread with tomatoes and fresh herbs." },
            { name: "Garlic Focaccia", price: "₹119", desc: "Herb-topped focaccia with roasted garlic oil." },
        ],
        bg: "bg-green-50",
        accent: "text-green-800",
    },
    {
        name: "Desserts",
        items: [
            { name: "Tiramisu", price: "₹179", desc: "Classic Italian dessert with coffee and mascarpone." },
            { name: "Chocolate Lava Cake", price: "₹199", desc: "Warm cake with gooey molten chocolate centre." },
            { name: "Cheesecake Slice", price: "₹159", desc: "Creamy New York-style cheesecake." },
            { name: "Crème Brûlée", price: "₹189", desc: "Vanilla custard with a caramelised sugar top." },
        ],
        bg: "bg-purple-50",
        accent: "text-purple-800",
    },
];

const MenuPage = () => {
    return (
        <div className="min-h-screen font-sans bg-[#f8f9f6] bg-grid">
            <Navbar transparent={false} />

            {/* Hero */}
            <section className="relative text-white py-40 px-6 text-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1600"
                    alt="Menu hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#1a110e]" />
                <div className="relative z-10 max-w-2xl mx-auto">
                    <AnimateSection>
                        <p className="text-cafegreen-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Offerings</p>
                        <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6">The Menu</h1>
                        <p className="text-white/70 text-lg">Crafted with heart. Brewed with passion.</p>
                    </AnimateSection>
                </div>
            </section>

            <MarqueeStripe />

            {/* Menu Categories */}
            <section className="py-20 px-6 max-w-6xl mx-auto">
                <AnimateStagger className="space-y-16">
                    {menuCategories.map((cat) => (
                        <AnimateItem key={cat.name} className={`rounded-3xl ${cat.bg} p-8 md:p-12 border border-white`}>
                            <h2 className={`text-3xl font-serif font-bold mb-8 ${cat.accent}`}>{cat.name}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {cat.items.map((item) => (
                                    <div key={item.name} className="flex items-start justify-between gap-4 py-4 border-b border-black/5">
                                        <div>
                                            <p className="font-bold text-gray-900 text-base">{item.name}</p>
                                            <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                                        </div>
                                        <span className={`font-serif font-bold text-xl shrink-0 ${cat.accent}`}>{item.price}</span>
                                    </div>
                                ))}
                            </div>
                        </AnimateItem>
                    ))}
                </AnimateStagger>
            </section>

            <Footer />
            <FloatingAction />
        </div>
    );
};

export default MenuPage;
