import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Building2, Smartphone } from 'lucide-react';

const Navigation = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { path: '/', label: 'Anasayfa' },
        { path: '/about-contact', label: 'Kurumsal & İletişim' },
    ];

    const isActivePath = (path) => location.pathname === path;

    return (
        /* Arka Plan: Donuk Buz Mavisi Cam Efekti (Backdrop Blur) */
        <nav className="bg-[#E9EFF5]/80 border-b border-construction-silver/50 sticky top-0 z-[100] backdrop-blur-xl shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">
                    {/* Logo - Modern Mimari Görünüm */}
                    <Link to="/" className="flex items-center space-x-4 group">
                        <div className="bg-construction-DEFAULT/10 p-2.5 rounded-xl border border-construction-DEFAULT/20 group-hover:bg-construction-DEFAULT transition-all duration-500 shadow-inner">
                            <Building2 className="h-7 w-7 text-construction-DEFAULT group-hover:text-white transition-colors" />
                        </div>
             <div className="flex flex-col">
                 {/* Ana Başlık: Eltaş Bölümü */}
                 <span className="text-xl md:text-2xl font-light text-construction-navy tracking-tight uppercase leading-none">
                     Eltaş <span className="font-bold text-construction-DEFAULT">Turizm İnşaat</span>
                 </span>

                 {/* Alt Başlık: Şirket Unvanı - Daha küçük ve geniş yayılımlı */}
                 <span className="text-[8px] md:text-[9px] text-construction-steel tracking-[0.15em] uppercase mt-1 font-bold whitespace-nowrap">
                     Ticaret Limited Şirketi
                 </span>
             </div>

                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="relative py-2 overflow-hidden group"
                            >
                                <span className={`text-[13px] font-bold tracking-widest uppercase transition-all duration-300 ${
                                    isActivePath(link.path) ? 'text-construction-DEFAULT' : 'text-construction-steel group-hover:text-construction-navy'
                                }`}>
                                    {link.label}
                                </span>
                                {/* Modern Mavi Alt Çizgi Animasyonu */}
                                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-construction-DEFAULT transform origin-right transition-transform duration-500 ease-out ${
                                    isActivePath(link.path) ? 'scale-x-100 origin-left' : 'scale-x-0 group-hover:scale-x-100 group-hover:origin-left'
                                }`} />
                            </Link>
                        ))}

                        <Link to="/about-contact">
                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: '#0f4c81', color: '#ffffff' }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white border-2 border-construction-DEFAULT text-construction-DEFAULT px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center shadow-md shadow-construction-navy/5"
                            >
                                <Smartphone className="w-4 h-4 mr-2" />
                                Teklif Alın
                            </motion.button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-construction-navy hover:text-construction-DEFAULT transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#F1F5F9] border-t border-construction-silver/50 absolute w-full overflow-hidden shadow-2xl"
                    >
                        <div className="px-6 py-10 space-y-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`block text-2xl font-black uppercase tracking-tighter ${
                                        isActivePath(link.path) ? 'text-construction-DEFAULT' : 'text-construction-navy'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-8 border-t border-construction-silver/50">
                                <Link to="/about-contact" onClick={() => setIsMenuOpen(false)}>
                                    <button className="w-full bg-construction-DEFAULT text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-construction-navy/20">
                                        İletişime Geç
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navigation;