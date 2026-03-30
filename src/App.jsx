import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { CartProvider } from '@/context/CartContext';
import { Toaster } from '@/components/ui/toaster';
import Navigation from '@/components/Navigation';
import HomePage from '@/pages/HomePage';
import AboutContact from '@/pages/AboutContact';
import ProductDetail from '@/pages/ProductDetail';
import Cart from '@/pages/Cart';
import Contact from '@/pages/Contact';

function App() {
    return (
        <Router>
            <CartProvider>
                {/* SEO ve Kurumsal Meta Ayarları */}
                <Helmet>
                    <title>Eltaş Yapı & Mühendislik | Geleceği İnşa Ediyoruz</title>
                    <link rel="icon" type="image/png" href="/OzmenLogo.png" />
                    <link rel="apple-touch-icon" href="/OzmenLogo.png" />
                    <meta property="og:image" content="/OzmenLogo.png" />
                    <meta name="theme-color" content="#0f4c81" /> {/* Mobil tarayıcı bar rengi */}
                </Helmet>

                {/* ANA DEĞİŞİKLİK BURADA:
                   1. bg-black -> bg-background (Açık gri/beyaz zemin)
                   2. text-white -> text-foreground (Koyu lacivert/gri metin)
                   3. selection -> Mavi temalı seçim vurgusu
                   4. antialiased -> Keskin mimari font görünümü
                */}
                <div className="min-h-screen bg-background text-foreground selection:bg-construction/20 selection:text-construction-DEFAULT antialiased transition-colors duration-500 flex flex-col">

                    {/* Navigasyon - Üstte Sabit */}
                    <Navigation />

                    {/* Ana İçerik Alanı */}
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/about-contact" element={<AboutContact />} />

                            {/* Legacy & E-ticaret Rotaları */}
                            <Route path="/urun/:id" element={<ProductDetail />} />
                            <Route path="/sepet" element={<Cart />} />
                            <Route path="/iletisim" element={<Contact />} />
                        </Routes>
                    </main>

                    {/* Bildirim Bileşeni (UI Feedback) */}
                    <Toaster />
                </div>
            </CartProvider>
        </Router>
    );
}

export default App;