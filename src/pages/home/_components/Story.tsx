import { Clock, Phone, MapPin, Coffee } from "lucide-react";
import { AnimateSection } from "@/lib/animations";

const Story = () => {
    return (
        <section className="py-24 bg-white bg-grid px-6">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                {/* Left Side: Image & Stats */}
                <AnimateSection variant="fadeLeft" className="w-full lg:w-1/2 relative">
                    <div className="relative rounded-3xl overflow-hidden aspect-square border border-gray-100 shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80"
                            alt="Belgium Café interior"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>

                    <div className="absolute -top-6 -right-6 w-16 h-16 bg-cafegreen-800 rounded-full flex items-center justify-center text-white shadow-lg z-10">
                        <Coffee size={24} />
                    </div>

                    {/* Floating Stats Box */}
                    <div className="absolute -bottom-8 -right-8 bg-white rounded-3xl p-6 shadow-2xl border border-gray-50 grid grid-cols-2 gap-x-12 gap-y-6 w-80">
                        {[
                            { value: "100+", label: "Menu Items" },
                            { value: "7", label: "Days a Week" },
                            { value: "12h", label: "Daily Hours" },
                            { value: "5★", label: "Star Rating" },
                        ].map((s) => (
                            <div key={s.label} className="text-center font-serif">
                                <div className="text-3xl font-bold text-cafegreen-800 mb-1">{s.value}</div>
                                <div className="text-[10px] font-sans font-bold tracking-widest text-gray-400 uppercase">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </AnimateSection>

                {/* Right Side: Content & Info */}
                <AnimateSection variant="fadeRight" className="w-full lg:w-1/2 lg:pl-8">
                    <div className="px-4 py-1.5 rounded-full bg-cafegreen-50 text-cafegreen-800 text-xs font-bold tracking-wider mb-6 border border-cafegreen-100 uppercase inline-flex items-center gap-2">
                        <span className="text-cafegreen-600">★</span> Our Story
                    </div>

                    <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                        Hamirpur's Most <span className="text-cafegreen-700 italic font-light">Beloved</span> Café
                    </h2>

                    <div className="space-y-4 text-gray-600 mb-10 leading-relaxed text-sm">
                        <p>
                            Belgium Café Hamirpur is the perfect spot for anyone who loves good coffee, great company, and a cozy vibe. Known for its rich Belgian-style flavours, the café offers freshly brewed coffees, delicious desserts, and tasty snacks that make every visit special.
                        </p>
                        <p>
                            Whether you are working, chilling with friends, or simply taking a break, Belgium Café gives you a warm and welcoming atmosphere. <span className="font-bold text-gray-900">It's not just a café — it's Hamirpur's favourite hangout!</span>
                        </p>
                    </div>

                    <div className="space-y-4">
                        {[
                            { icon: <Clock size={16} />, label: "OPEN EVERY DAY", value: "Monday – Sunday: 10:00 AM – 10:00 PM" },
                            { icon: <Phone size={16} />, label: "CALL US", value: "+91 97364 11919" },
                            { icon: <MapPin size={16} />, label: "LOCATION", value: "Hamirpur, Himachal Pradesh" },
                            { icon: <span className="font-serif text-base leading-none">~</span>, label: "SERVICES", value: "Dine In • Take Away • Home Delivery" },
                        ].map((row) => (
                            <div key={row.label} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50/50">
                                <div className="w-10 h-10 rounded-full bg-cafegreen-50 text-cafegreen-700 flex items-center justify-center shrink-0">{row.icon}</div>
                                <div>
                                    <div className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-0.5">{row.label}</div>
                                    <div className="text-sm font-semibold text-gray-900">{row.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="mt-8 bg-cafegreen-800 text-white px-7 py-4 rounded-xl font-bold text-xs tracking-widest uppercase hover:bg-cafegreen-700 transition-colors flex items-center gap-2 hover:scale-[1.02]">
                        VISIT OFFICIAL WEBSITE <span className="text-lg leading-none mb-0.5">↗</span>
                    </button>
                </AnimateSection>

            </div>
        </section>
    );
};

export default Story;
