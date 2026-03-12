import { Clock, Phone, MapPin, Award, Instagram, Facebook } from "lucide-react";
import { AnimateSection } from "@/lib/animations";

const Story = () => {
    return (
        <section className="py-12 md:py-24 bg-white bg-grid px-4 md:px-6">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-24 items-center">

                {/* Left Side: Image & Stats */}
                <AnimateSection variant="fadeLeft" className="w-full lg:w-1/2 relative">
                    <div className="relative rounded-3xl overflow-hidden aspect-[4/3] md:aspect-square border border-yellow-100 shadow-xl">
                        <img
                            src="/story-bg.png"
                            alt="Chhotu di Hatti Sweets Display"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#4a0e0e]/60 to-transparent" />
                    </div>

                    <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center text-white shadow-lg z-10">
                        <Award size={20} className="md:w-6 md:h-6" />
                    </div>

                    {/* Floating Stats Box - Hidden on mobile to save vertical space */}
                    <div className="hidden md:grid absolute -bottom-8 -right-8 bg-white rounded-3xl p-6 shadow-2xl border border-gray-50 grid-cols-2 gap-x-12 gap-y-6 w-80">
                        {[
                            { value: "50+", label: "Years Legacy" },
                            { value: "7", label: "Days a Week" },
                            { value: "150+", label: "Menu Items" },
                            { value: "⭐", label: "Top Rated" },
                        ].map((s) => (
                            <div key={s.label} className="text-center font-serif">
                                <div className="text-3xl font-bold text-yellow-600 mb-1">{s.value}</div>
                                <div className="text-[10px] font-sans font-bold tracking-widest text-gray-400 uppercase">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </AnimateSection>

                {/* Right Side: Content & Info */}
                <AnimateSection variant="fadeRight" className="w-full lg:w-1/2 lg:pl-8">
                    <div className="px-4 py-1.5 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold tracking-wider mb-6 border border-yellow-200 uppercase inline-flex items-center gap-2">
                        <span className="text-yellow-500">★</span> Our Story
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#4a0e0e] mb-4 md:mb-6 leading-tight">
                        Hamirpur's <span className="text-yellow-600 italic font-light">Favourite</span> Sweet Shop
                    </h2>

                    <div className="space-y-3 md:space-y-4 text-gray-600 mb-8 md:mb-10 leading-snug md:leading-relaxed text-xs md:text-sm">
                        <p>
                            Chhotu di Hatti has been the heart of Hamirpur's sweet culture since 1971. Located on Lambloo Road, Baru, our shop has been serving authentic Indian sweets, bakery items, and delicious fast food for over 50 years under the trusted ownership of Pawan Kumar.
                        </p>
                        <p>
                            From our signature Barfi and Rasmalai to freshly baked cakes, hot momos, and crispy burgers — <span className="font-bold text-[#4a0e0e]">Chhotu di Hatti is where tradition meets taste!</span>
                        </p>
                    </div>

                    {/* Social Rating & Follow Links */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-4 mb-10">
                        {/* Google Rating Badge */}
                        <a 
                            href="https://share.google/iUswKBWe8IWrsHWVT"
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-white border border-gray-100 shadow-sm hover:shadow-md px-4 py-2.5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5"
                        >
                            <div className="flex bg-gray-50 p-1.5 rounded-full border border-gray-100">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-center gap-1 text-yellow-400">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-[#4a0e0e] text-[11px] font-bold tracking-wide uppercase mt-0.5">Rate us on Google</span>
                            </div>
                        </a>

                        <div className="h-px w-full sm:w-px sm:h-auto bg-gray-200" />

                        {/* Social Follow Actions */}
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">Follow Us</span>
                            <a 
                                href="https://www.instagram.com/chhotu_di_hatti_hamirpur_baru?igsh=MXNmZXo0ZW80MnFi" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 text-white flex items-center justify-center hover:scale-110 shadow-md transition-all duration-300"
                            >
                                <Instagram size={18} />
                            </a>
                            <a 
                                href="https://www.facebook.com/p/Chhotu-di-hatti-100063722003702/" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 shadow-md transition-all duration-300"
                            >
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="space-y-3 md:space-y-4">
                        {[
                            { icon: <Clock size={16} />, label: "OPEN EVERY DAY", value: "Monday – Sunday" },
                            { icon: <Phone size={16} />, label: "CALL US", value: "+91 94596-11012 / 98822-45733" },
                            { icon: <MapPin size={16} />, label: "LOCATION", value: "Lambloo Road, Baru, Hamirpur (H.P)" },
                            { icon: <span className="font-serif text-base leading-none">~</span>, label: "PROPRIETOR", value: "Pawan Kumar" },
                        ].map((row) => (
                            <div key={row.label} className="flex items-center gap-4 p-3 md:p-4 rounded-xl border border-gray-100 bg-gray-50/50">
                                <div className="w-10 h-10 rounded-full bg-yellow-50 text-yellow-600 flex items-center justify-center shrink-0">{row.icon}</div>
                                <div>
                                    <div className="text-[9px] md:text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-0.5">{row.label}</div>
                                    <div className="text-xs md:text-sm font-semibold text-gray-900">{row.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimateSection>

            </div>
        </section>
    );
};

export default Story;
