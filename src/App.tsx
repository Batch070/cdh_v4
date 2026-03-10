import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/home/Index";
import MenuPage from "./pages/menu/Index";
import GalleryPage from "./pages/gallery/Index";
import AboutPage from "./pages/about/Index";
import ContactPage from "./pages/contact/Index";
import NotFound from "./pages/home/NotFound";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
