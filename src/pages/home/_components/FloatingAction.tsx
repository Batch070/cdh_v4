import { Phone, X } from "lucide-react";
import { useState } from "react";

const FloatingAction = () => {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    return (
        <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2">
            {/* Dismiss button */}
            <button
                onClick={() => setVisible(false)}
                aria-label="Dismiss"
                className="w-8 h-8 bg-gray-700 hover:bg-gray-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
            >
                <X size={14} />
            </button>

            {/* Call button */}
            <a
                href="tel:+919736411919"
                className="bg-orange-500 hover:bg-orange-600 active:scale-95 text-black px-4 py-3 sm:px-6 sm:py-4 rounded-full font-bold flex items-center gap-2 sm:gap-3 shadow-xl transition-all hover:scale-105"
            >
                <Phone size={18} className="fill-black/10 shrink-0" strokeWidth={2.5} />
                <div className="flex flex-col text-left leading-tight">
                    <span className="text-[9px] sm:text-[10px] uppercase font-black tracking-widest text-[#5c2a05]">CALL US</span>
                    <span className="text-sm sm:text-base tracking-tight font-black">+91 97364 11919</span>
                </div>
            </a>
        </div>
    );
};

export default FloatingAction;
