const offers = [
    {
        name: "Special Bhajji (1kg)",
        image: "/spbhaaji.png",
        originalPrice: 300,
        offerPrice: 250,
        savings: 50,
        whatsappMsg: "Hi%2C%20I%20want%20to%20order%20Special%20Bhajji%201kg%20(₹250%20offer)",
    },
    {
        name: "Bhajji (1kg)",
        image: "/bhaji.png",
        originalPrice: 200,
        offerPrice: 170,
        savings: 30,
        whatsappMsg: "Hi%2C%20I%20want%20to%20order%20Bhajji%201kg%20(₹170%20offer)",
    },
];

const SpecialOffer = () => {
    return (
        <section className="relative py-12 px-4 overflow-hidden">
            {/* SVG Background Pattern */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-b from-orange-50 via-amber-50 to-white" />
                <svg
                    className="absolute inset-0 w-full h-full opacity-[0.07]"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <pattern
                            id="offerPattern"
                            x="0"
                            y="0"
                            width="80"
                            height="80"
                            patternUnits="userSpaceOnUse"
                        >
                            <path d="M40 0 L50 10 L40 20 L30 10 Z" fill="#c2410c" />
                            <circle cx="10" cy="40" r="4" fill="#ea580c" />
                            <circle cx="70" cy="40" r="4" fill="#ea580c" />
                            <path
                                d="M40 55 L43 65 L53 65 L45 71 L48 81 L40 75 L32 81 L35 71 L27 65 L37 65 Z"
                                fill="#9a3412"
                            />
                            <circle cx="0" cy="0" r="2" fill="#f97316" />
                            <circle cx="80" cy="0" r="2" fill="#f97316" />
                            <circle cx="0" cy="80" r="2" fill="#f97316" />
                            <circle cx="80" cy="80" r="2" fill="#f97316" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#offerPattern)" />
                </svg>
                <svg
                    className="absolute -top-20 -left-20 w-72 h-72 opacity-10"
                    viewBox="0 0 200 200"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="100" cy="100" r="80" fill="#f97316" />
                </svg>
                <svg
                    className="absolute -bottom-20 -right-20 w-72 h-72 opacity-10"
                    viewBox="0 0 200 200"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="100" cy="100" r="80" fill="#ea580c" />
                </svg>
            </div>

            <div className="max-w-5xl mx-auto relative z-10">
                <h2 className="text-center text-3xl md:text-4xl font-bold text-[#4a0e0e] mb-2">
                    🔥 Special Offer
                </h2>
                <p className="text-center text-orange-600 font-medium mb-10 text-lg">
                    Limited Time Deal — Don't Miss Out!
                </p>

                <div className="flex flex-nowrap sm:justify-center items-strech gap-4 sm:gap-8 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
                    {offers.map((offer, idx) => (
                        <div
                            key={idx}
                            className="shrink-0 w-[85vw] sm:w-[400px] snap-center relative bg-white rounded-2xl shadow-xl overflow-hidden border border-orange-100 hover:shadow-2xl transition-shadow items-strech duration-300 group flex flex-col"
                        >
                            {/* Offer Badge */}
                            <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-pulse">
                                🎉 SPECIAL OFFER
                            </div>

                            {/* Image */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={offer.image}
                                    alt={offer.name}
                                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-md">
                                    SAVE ₹{offer.savings}
                                </div>
                            </div>

                            {/* Details */}
                            <div className="p-5 text-center">
                                <h3 className="text-xl font-bold text-[#4a0e0e] mb-3">
                                    {offer.name}
                                </h3>

                                <div className="flex items-center justify-center gap-3 mb-4">
                                    <span className="text-gray-400 line-through text-lg font-medium">
                                        ₹{offer.originalPrice}
                                    </span>
                                    <span className="text-3xl font-extrabold text-green-600">
                                        ₹{offer.offerPrice}
                                    </span>
                                </div>

                                <a
                                    href={`https://wa.me/917219427584?text=${offer.whatsappMsg}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-[#4a0e0e] font-bold py-2.5 px-8 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.5)] hover:shadow-[0_0_25px_rgba(251,191,36,0.7)] transition-all duration-300 transform hover:scale-105"
                                >
                                    Order Now 🛒
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SpecialOffer;
