import Navbar from "../home/_components/Navbar";
import Footer from "../home/_components/Footer";
import FloatingAction from "../home/_components/FloatingAction";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import PureVegMarquee from "@/components/ui/pure-veg-marquee";
import { AnimateSection, AnimateStagger, AnimateItem } from "@/lib/animations";

const fastFoodPattern = "https://www.transparenttextures.com/patterns/food.png";

const menuCategories = [
    {
        id: "indian",
        name: "Indian",
        emoji: "🍛",
        tagline: "Authentic North Indian Flavours",
        image: "/cat-indian.png",
        items: [
            { name: "Chhole Bhature (2 pcs)", price: "₹70" },
            { name: "Samosa", price: "₹15" },
            { name: "Chana Samosa", price: "₹35 / ₹50" },
            { name: "Chana Tikki", price: "₹40 / ₹60" },
            { name: "Tikki", price: "₹40" },
            { name: "Mix Pakore (200g)", price: "₹50" },
            { name: "Paneer Pakore (150g)", price: "₹60" }
        ]
    },
    {
        id: "burgers",
        name: "Burger",
        emoji: "🍔",
        tagline: "Crispy, Cheesy & Loaded",
        image: "/cat-burger.png",
        items: [
            { name: "Veg Burger", price: "₹35" },
            { name: "Cheese Burger", price: "₹60" },
            { name: "Cheese Slice Burger", price: "₹60" },
            { name: "Burger Combo", price: "₹90" },
            { name: "Veg Chowmein Burger", price: "₹60" },
            { name: "Veg Sandwich", price: "₹40" },
            { name: "Cheese Sandwich", price: "₹60" },
            { name: "Cheese Slice Sandwich", price: "₹60" }
        ]
    },
    {
        id: "beverages",
        name: "Beverages",
        emoji: "☕",
        tagline: "Hot & Cold Drinks to Refresh",
        image: "/cat-beverages.png",
        items: [
            { name: "Assam Tea", price: "₹15" },
            { name: "Lemon Tea", price: "₹20" },
            { name: "Green Tea", price: "₹25" },
            { name: "Hot Coffee", price: "₹25" },
            { name: "Black Tea", price: "₹15" },
            { name: "Cold Coffee", price: "₹60" },
            { name: "Black Coffee", price: "₹20" },
            { name: "Milk", price: "₹40" }
        ]
    },
    {
        id: "shakes",
        name: "Shakes",
        emoji: "🥤",
        tagline: "Rich & Thick Indulgent Shakes",
        image: "/cat-shakes.png",
        items: [
            { name: "Vanilla Shake", price: "₹80" },
            { name: "Strawberry Shake", price: "₹80" },
            { name: "Mango Shake", price: "₹80" },
            { name: "Butter Scotch Shake", price: "₹80" },
            { name: "Chocolate Shake", price: "₹80" },
            { name: "Banana Shake", price: "₹80" },
            { name: "Oreo Shake", price: "₹90" },
            { name: "Banana Dry Fruit Shake", price: "₹100" },
            { name: "Fresh Lime Soda", price: "₹40" },
            { name: "Lassi", price: "₹40" }
        ]
    },
    {
        id: "appetizer",
        name: "Appetizer",
        emoji: "🥟",
        tagline: "Perfect Starters & Quick Bites",
        image: "/cat-appetizer.png",
        items: [
            { name: "Momo", price: "₹35 / ₹70" },
            { name: "Fried Momo", price: "₹45 / ₹80" },
            { name: "Chili Momo", price: "₹160" },
            { name: "Spring Roll", price: "₹40 / ₹70" },
            { name: "French Fries", price: "₹100 / ₹160" },
            { name: "Honey Chilli Potato", price: "₹160" },
            { name: "Veg Manchurian", price: "₹100 / ₹180" },
            { name: "Cheese Chilli", price: "₹200 / ₹350" },
            { name: "Mushroom Chilli", price: "₹200 / ₹350" }
        ]
    },
    {
        id: "noodle",
        name: "Noodle",
        emoji: "🍜",
        tagline: "Hot, Spicy & Comforting",
        image: "/cat-noodle.png",
        items: [
            { name: "Plain Maggi", price: "₹35" },
            { name: "Veg Maggi", price: "₹45" },
            { name: "Paneer Maggi", price: "₹55" },
            { name: "Special Tadka Maggi", price: "₹60" },
            { name: "Noodle", price: "₹40 / ₹80" },
            { name: "Sigpuri Noodle", price: "₹60 / ₹120" },
            { name: "Veg Haka Noodle", price: "₹60 / ₹120" },
            { name: "Chilli Garlic Noodle", price: "₹60 / ₹120" },
            { name: "Cheese Noodle", price: "₹60 / ₹120" }
        ]
    },
    {
        id: "sweets",
        name: "Sweets",
        emoji: "🍬",
        tagline: "Handcrafted Traditional Delicacies",
        image: "/cat-sweets.png",
        items: [
            { name: "Rasmalai", price: "₹45 / ₹90" },
            { name: "Rasgulla (2 pcs)", price: "₹40" },
            { name: "Gulab Jamun (2 pcs)", price: "₹40" },
            { name: "Chamcham (2 pcs)", price: "₹50" },
            { name: "Cream Jamun (2 pcs)", price: "₹50" },
            { name: "Barfi (150 gm)", price: "₹80" },
            { name: "Gajar Halwa (150 gm)", price: "₹60" },
            { name: "Amrati (2 pcs)", price: "₹40" },
            { name: "Jalebi (150 gm)", price: "₹40" }
        ]
    },
    {
        id: "bakery",
        name: "Bakery & Pastry",
        emoji: "🎂",
        tagline: "Freshly Baked with Love",
        image: "/cat-bakery.png",
        items: [
            { name: "Vanilla Cake", price: "₹400 / ₹700" },
            { name: "Strawberry Cake", price: "₹400 / ₹700" },
            { name: "Pineapple Cake", price: "₹400 / ₹700" },
            { name: "Butter Scotch Cake", price: "₹400 / ₹700" },
            { name: "Chocolate Cake", price: "₹400 / ₹700" },
            { name: "Black Forest Cake", price: "₹400 / ₹700" },
            { name: "Fruit Cake", price: "₹500 / ₹900" },
            { name: "Red Velvet Pastry", price: "₹50" },
            { name: "Black Forest Pastry", price: "₹35" },
            { name: "Chocolate Pastry", price: "₹35" },
            { name: "Vanilla Pastry", price: "₹35" },
            { name: "Cup Cake", price: "₹25" },
            { name: "Butterscotch Pastry", price: "₹35" },
            { name: "Strawberry Pastry", price: "₹35" }
        ]
    },
    {
        id: "soup",
        name: "Soup",
        emoji: "🥣",
        tagline: "Warm & Comforting",
        image: "/cat-soup.png",
        items: [
            { name: "Veg Soup", price: "₹50" },
            { name: "Veg Manchurian Soup", price: "₹60" }
        ]
    }
];

const MenuPage = () => {
    return (
        <div className="min-h-screen font-sans bg-[#FBF7F0] relative overflow-hidden">
            {/* Extremely Subtle Fast Food Background Pattern */}
            <div 
                className="absolute inset-0 z-0 pointer-events-none opacity-[0.5] mix-blend-multiply"
                style={{ 
                    backgroundImage: `url("${fastFoodPattern}")`,
                    backgroundSize: '250px 250px'
                }}
            />

            <Navbar transparent={false} />

            {/* Restored Menu Hero Header */}
            <section className="relative text-white h-[40vh] min-h-[400px] flex items-center justify-center px-6 overflow-hidden">
                <img
                    src="/hero-bg.png"
                    alt="Menu hero"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center pt-20 text-center">
                    <AnimateSection>
                        <p className="text-yellow-400 text-sm font-bold tracking-[0.4em] uppercase mb-4 drop-shadow-md">Our Offerings</p>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 tracking-tight text-white drop-shadow-lg">The Menu</h1>
                    </AnimateSection>
                </div>
            </section>

            <MarqueeStripe />
            <PureVegMarquee />

            {/* Main Menu Layout: Sidebar + List Grid */}
            <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
                
                {/* Visual Header inspired by Breakfast Menu reference */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center mb-6">
                        <img 
                            src="/logo.png" 
                            alt="Chhotu di Hatti" 
                            className="w-32 h-32 md:w-40 md:h-40 object-contain drop-shadow-md mix-blend-multiply"
                        />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-serif font-semibold text-[#1F3323] tracking-tight mb-2">
                        Chhotu di Hatti Menu
                    </h1>
                </div>

                    {/* Full Width Content Section with Animation */}
                    <div className="flex-1 max-w-5xl mx-auto space-y-24">
                        {menuCategories.map((cat) => (
                            <div key={cat.id} id={cat.id} className="scroll-mt-40">
                                {/* Category Header */}
                                <AnimateSection>
                                    <div className="mb-8 border-b border-[#1F3323]/10 pb-4">
                                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1F3323] tracking-tight">{cat.name}</h2>
                                    </div>
                                </AnimateSection>

                                {/* Row Items styling precisely matching reference image styling features */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                                    {/* Left Side: Animated Category Accent Image */}
                                    <div className="block mb-8 lg:mb-0 lg:col-span-4 relative group">
                                        <div className="absolute inset-0 bg-yellow-400/10 blur-3xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-700" />
                                        <img 
                                            src={cat.image} 
                                            alt={cat.name} 
                                            className="w-56 md:w-full max-w-sm mx-auto aspect-square object-contain drop-shadow-2xl animate-float"
                                            style={{ animationDelay: `${cat.id.length * 0.1}` }}
                                        />
                                    </div>
                                    
                                    {/* Right Side: Menu Items Grid (No Thumbnails) */}
                                    <div className="lg:col-span-8">
                                        <AnimateStagger className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 text-left">
                                            {cat.items.map((item) => (
                                                <AnimateItem key={item.name}>
                                                    <div className="flex items-center gap-4 py-4 border-b border-dashed border-[#1F3323]/20 hover:bg-[#1F3323]/[0.02] transition-colors rounded-lg px-2 -mx-2 group cursor-default">
                                                        <div className="flex-1 min-w-0 pr-2 group-hover:pl-2 transition-all duration-300">
                                                            <div className="flex justify-between items-baseline mb-1">
                                                                <h3 className="font-serif text-[17px] md:text-[18px] font-bold text-[#1F3323] break-words pr-4 tracking-tight leading-snug group-hover:text-[#ea580c] transition-colors">{item.name}</h3>
                                                                <span className="text-[18px] font-bold text-[#1F3323] shrink-0 font-serif whitespace-nowrap">{item.price}</span>
                                                            </div>
                                                            <p className="text-[14px] text-[#1F3323]/60 line-clamp-2 leading-relaxed">Delicious {cat.name.toLowerCase()} preparation perfectly crafted for you.</p>
                                                        </div>
                                                    </div>
                                                </AnimateItem>
                                            ))}
                                        </AnimateStagger>
                                    </div>
                                </div>
                                
                                {/* Inner Section Marquee Divider to fill empty space beautifully */}
                                <div className="mt-16 mb-8 overflow-hidden py-4 border-y border-[#1F3323]/5 bg-white/40">
                                    <div className="flex whitespace-nowrap animate-marquee-slow items-center gap-8">
                                        {[...Array(6)].map((_, i) => (
                                            <span key={i} className="flex items-center gap-8 text-[11px] font-bold tracking-[0.3em] uppercase text-yellow-600/80">
                                                ★ Fresh Ingredients ★ Made to Order ★ Authentic Taste
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </section>

            <Footer />
            <FloatingAction />
        </div>
    );
};

export default MenuPage;
