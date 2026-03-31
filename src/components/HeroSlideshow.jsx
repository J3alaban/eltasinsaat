import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  {
    id: 1,
    url: "/image1.jpg",
    title: "Lüks Konut Projeleri",
    subtitle: "Modern Yaşam"
  },
  {
    id: 2,
    url: "/image2.jpg",
    title: "Mimari Tasarım",
    subtitle: "Estetik Vizyon"
  },
  {
    id: 3,
    url: "/image3.jpg",
    title: "Kentsel Dönüşüm",
    subtitle: "Güvenli Gelecek"
  },
  {
    id: 4,
    url: "/image4.jpg",
    title: "İş Merkezleri",
    subtitle: "Ticari Prestij"
  },
  {
    id: 5,
    url: "/image5.jpg",
    title: "Endüstriyel Yapılar",
    subtitle: "Fonksiyonel Çözümler"
  },
  {
    id: 6,
    url: "/image6.jpg",
    title: "Sürdürülebilir Mimari",
    subtitle: "Doğa Dostu"
  } ,


   {
    id: 7,
    url: "/image7.jpg",
    title: "Sağlam İşçilik",
    subtitle: "Profesyonel Çözümler"
  }



];

const HeroSlideshow = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const nextSlide = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 4500);
        return () => clearInterval(timer);
    }, []);

    // Reveal (Açığa Çıkarma) Animasyon Varyantları - Mavi panel yarı saydam yapıldı
    const revealVariants = {
        hidden: {
            clipPath: 'inset(0 100% 0 0)',
            opacity: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.6)' // Geçiş anındaki mavi panel (yarı saydam)
        },
        visible: {
            clipPath: 'inset(0 0% 0 0)',
            opacity: 1,
            backgroundColor: 'rgba(15, 23, 42, 0)', // Tam açıldığında şeffaflaşır
            transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] }
        },
        exit: {
            clipPath: 'inset(0 0 0 100%)',
            opacity: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.6)', // Kapanırken mavi panel (yarı saydam)
            transition: { duration: 1, ease: [0.77, 0, 0.175, 1] }
        }
    };

    return (
        <div className="relative w-full h-[500px] md:h-[650px] overflow-hidden rounded-[2.5rem] bg-construction-navy group border border-construction-silver/20 shadow-2xl">

            <AnimatePresence initial={false} mode="wait">
                <motion.div
                    key={currentIndex}
                    variants={revealVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute inset-0 w-full h-full z-20"
                >
                    {/* ANA GÖRSEL - Reveal Maskesi ile Açılır */}
                    <motion.img
                        initial={{ scale: 1.3 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5 }}
                        src={images[currentIndex].url}
                        alt={images[currentIndex].title}
                        className="absolute inset-0 w-full h-full object-cover -z-10"
                    />

                    {/* Overlay - Gradyan Maskeyi Destekler */}
                    <div className="absolute inset-0 bg-gradient-to-r from-construction-navy/80 via-transparent to-transparent z-10" />

                    {/* MASKED TEXT AREA - Metinler de Maske ile Reveal Edilir */}
                    <div className="absolute inset-0 flex flex-col justify-center px-12 md:px-24 z-20">
                        <div className="overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
                                className="text-construction-accent font-bold uppercase tracking-[0.4em] text-xs md:text-sm mb-4 block"
                            >
                                {images[currentIndex].subtitle}
                            </motion.span>
                        </div>

                        <div className="overflow-hidden py-2">
                            <motion.h3
                                initial={{ y: "110%" }}
                                animate={{ y: 0 }}
                                transition={{ delay: 0.7, duration: 0.8, ease: "circOut" }}
                                className="text-white text-4xl md:text-7xl font-extrabold tracking-tighter uppercase leading-[0.9] max-w-2xl"
                            >
                                {images[currentIndex].title}
                            </motion.h3>
                        </div>

                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="h-1.5 bg-construction-DEFAULT mt-8 rounded-full origin-left w-[120px]"
                        />
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigasyon Okları */}
            <div className="absolute bottom-10 right-10 flex gap-4 z-30">
                <button
                    onClick={prevSlide}
                    className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-construction-DEFAULT hover:scale-110 transition-all"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                    onClick={nextSlide}
                    className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-construction-DEFAULT hover:scale-110 transition-all"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Progress / Indicator Area */}
            <div className="absolute bottom-10 left-12 flex items-center gap-6 z-30">
                <span className="text-white font-mono text-sm tracking-widest">
                    0{currentIndex + 1} / 0{images.length}
                </span>
                <div className="flex gap-2">
                    {images.map((_, idx) => (
                        <div
                            key={idx}
                            className={`h-1 transition-all duration-700 rounded-full ${
                                currentIndex === idx ? 'w-10 bg-construction-DEFAULT' : 'w-2 bg-white/20'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HeroSlideshow;