import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import SpecialOffer from "./_components/SpecialOffer";
import MarqueeStripe from "@/components/ui/marquee-stripe";
import PureVegMarquee from "@/components/ui/pure-veg-marquee";
import DeliveryMarquee from "@/components/ui/delivery-marquee";
import Services from "./_components/Services";
import Story from "./_components/Story";
import Deals from "./_components/Deals";
import Gallery from "./_components/Gallery";
import Footer from "./_components/Footer";
import FloatingAction from "./_components/FloatingAction";

const Index = () => {
    return (
        <div className="min-h-screen relative font-sans">
            <Navbar transparent />
            <main>
                <Hero />
                <MarqueeStripe />
                <PureVegMarquee />
                <SpecialOffer />
                <MarqueeStripe 
                    items={["Limited Time Deal", "Special Combo Offers", "Order on WhatsApp", "Save ₹50 on 1kg Bhajji", "Hot & Crispy"]} 
                    bgColor="bg-orange-600"
                    textColor="text-white"
                    dotColor="text-yellow-200"
                />
                <Services />
                <DeliveryMarquee />
                <Story />
                <MarqueeStripe
                    direction="right"
                    bgColor="bg-[#4a0e0e]"
                    textColor="text-white/70"
                    dotColor="text-yellow-300"
                />
                <Deals />
                <Gallery />
            </main>
            <Footer />
            <FloatingAction />
        </div>
    );
};

export default Index;
