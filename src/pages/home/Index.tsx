import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import MarqueeStripe from "@/components/ui/marquee-stripe";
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
                <Services />
                <Story />
                <MarqueeStripe
                    direction="right"
                    bgColor="bg-cafegreen-800"
                    textColor="text-white/70"
                    dotColor="text-yellow-400"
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
