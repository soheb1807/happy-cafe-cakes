import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import FloatingWA from "./components/FloatingWA";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CakesPage from "./pages/CakesPage";
import CafePage from "./pages/CafePage";
import AboutPage from "./pages/AboutPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-brand-cream text-brand-dark font-sans selection:bg-brand-pink selection:text-white">
            <Navbar />
            <CartDrawer />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cakes" element={<CakesPage />} />
                <Route path="/cafe" element={<CafePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>

            <Footer />
            <FloatingWA />
          </div>
        </Router>
      </CartProvider>
    </LanguageProvider>
  );
}
