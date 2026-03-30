import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { HardHat, ShieldCheck, Ruler, Building, Construction, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServiceCard from '@/components/ServiceCard';
import HeroSlideshow from '@/components/HeroSlideshow';

const HomePage = () => {
    // İnşaat şirketine özel hizmet tanımlamaları
    const services = [
        {
            icon: Building,
            title: "Konut Projeleri",
            description: "Modern mimari ve konforun buluştuğu, deprem yönetmeliğine uygun güvenli yaşam alanları inşa ediyoruz."
        },
        {
            icon: Construction,
            title: "Endüstriyel Yapılar",
            description: "Fabrika, depo ve lojistik merkezleri gibi yüksek dayanıklılık gerektiren endüstriyel tesis çözümleri."
        },
        {
            icon: Ruler,
            title: "Mimari Tasarım",
            description: "Fonksiyonel ve estetik açıdan kusursuz, gelecek vizyonu taşıyan özgün mimari projeler geliştiriyoruz."
        },
        {
            icon: HardHat,
            title: "Proje Yönetimi",
            description: "Planlamadan anahtar teslime kadar tüm süreçlerde bütçe ve zaman yönetimi disiplini sağlıyoruz."
        }
    ];

    const features = [
        {
            icon: ShieldCheck,
            title: "Kalite Güvencesi",
            desc: "Kullandığımız her malzeme ve uyguladığımız her teknik uluslararası kalite standartlarındadır."
        },
        {
            icon: MapPin,
            title: "Zamanında Teslim",
            desc: "Projelerimizi taahhüt ettiğimiz tarihlerde, eksiksiz ve oturuma hazır şekilde teslim ediyoruz."
        },
        {
            icon: Building,
            title: "Sürdürülebilirlik",
            desc: "Doğaya saygılı, enerji verimliliği yüksek ve çevre dostu yapı teknolojileri kullanıyoruz."
        }
    ];

    return (
        /* Arka Plan: Donuk Buz Mavisi-Gri Tonu (#E9EFF5) */
        <div className="bg-[#E9EFF5] min-h-screen text-construction-navy selection:bg-construction/20 selection:text-construction-DEFAULT antialiased">
            <Helmet>
                <title>Eltaş Yapı & Mühendislik - Geleceği İnşa Ediyoruz</title>
                <meta name="description" content="Lüks konut projeleri, endüstriyel yapılar ve mühendislik çözümleri." />
            </Helmet>

            {/* --- HERO SECTION --- */}
            <section className="relative overflow-hidden pt-24 md:pt-36 bg-gradient-to-b from-[#DDE5ED] to-[#E9EFF5]">
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-5xl mx-auto mb-20"
                    >
                        <div className="inline-block border border-construction-steel/30 text-construction-navy px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.4em] mb-8 bg-[#F1F5F9]/80 backdrop-blur-sm shadow-inner">
                            Eltaş Yapı & Mühendislik
                        </div>

                        <h1 className="text-5xl md:text-8xl font-light text-construction-navy mb-8 leading-[1.1] tracking-tighter">
                            Geleceği <span className="font-bold text-construction-DEFAULT italic text-shadow-sm">Tasarlıyor</span> <br />
                            Güvenle <span className="font-extrabold text-[#1E3A5F]">İnşa Ediyoruz</span>
                        </h1>

                        <p className="text-construction-steel text-base md:text-xl max-w-3xl mx-auto leading-relaxed font-medium opacity-90 mb-10">
                            Çeyrek asırlık tecrübemizle, şehrin dokusuna değer katan prestijli yapılar ve modern yaşam alanları oluşturuyoruz.
                        </p>
                    </motion.div>
                </div>

                {/* SLIDESHOW AREA */}
                <div className="w-full max-w-[1700px] mx-auto px-4 pb-20">
                    <div className="rounded-[2.5rem] overflow-hidden shadow-2xl shadow-construction-navy/10 border-4 border-white/50 bg-[#F1F5F9] p-1">
                        <HeroSlideshow />
                    </div>
                </div>
            </section>

            {/* --- SERVICES SECTION --- */}
            <section id="services" className="py-32 bg-[#F1F5F9] border-y border-construction-silver/30">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                        <div className="max-w-2xl text-left">
                            <h2 className="text-4xl md:text-6xl font-extrabold text-construction-navy mb-6 tracking-tighter uppercase">
                                Uzmanlık <span className="text-construction-DEFAULT">Alanlarımız</span>
                            </h2>
                            <p className="text-construction-steel text-lg font-medium italic opacity-80">
                                Konsept tasarımdan anahtar teslime kadar profesyonel mühendislik çözümleri.
                            </p>
                        </div>
                        <div className="hidden md:block h-[2px] flex-1 bg-gradient-to-r from-construction-silver to-transparent mx-10 mb-6"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        {services.map((service, index) => (
                            <ServiceCard key={index} {...service} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* --- WHY US SECTION --- */}
            <section className="py-32 bg-[#E9EFF5] relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                        <div className="order-2 lg:order-1">
                            <h2 className="text-4xl md:text-6xl font-extrabold text-construction-navy mb-12 leading-none tracking-tighter uppercase">
                                Neden <br />
                                <span className="text-construction-DEFAULT text-3xl md:text-5xl">Eltaş Yapı?</span>
                            </h2>

                            <div className="grid gap-6">
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="group flex items-start gap-6 p-8 rounded-3xl bg-[#F8FAFC]/60 border border-white/40 hover:bg-white hover:shadow-xl hover:shadow-construction-navy/5 transition-all duration-500"
                                    >
                                        <div className="bg-[#DDE5ED] p-4 rounded-2xl group-hover:bg-construction-DEFAULT transition-colors duration-500 shadow-sm">
                                            <feature.icon className="w-7 h-7 text-construction-DEFAULT group-hover:text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-construction-navy mb-2 tracking-wide">
                                                {feature.title}
                                            </h3>
                                            <p className="text-construction-steel leading-relaxed font-medium text-sm">{feature.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Image Side */}
                        <div className="relative order-1 lg:order-2">
                            <div className="absolute -inset-10 bg-construction-DEFAULT/10 rounded-[3rem] blur-3xl opacity-40" />
                            <div className="relative rounded-[3rem] overflow-hidden border-8 border-white/30 shadow-2xl aspect-[4/5] bg-[#DDE5ED]">
                                <img
                                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                                    alt="Modern Mimari"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-construction-navy/70 via-transparent to-transparent" />
                                <div className="absolute bottom-12 left-12">
                                    <p className="text-white font-black text-6xl tracking-tighter">25+</p>
                                    <p className="text-construction-accent uppercase tracking-[0.3em] text-xs font-bold mt-2">Yıllık Mühendislik Güveni</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CALL TO ACTION --- */}
            <section className="py-24 bg-[#0F3A5F] relative overflow-hidden">
                <div className="container mx-auto px-4 flex flex-col items-center relative z-10 text-center">
                    <h2 className="text-4xl md:text-7xl font-black text-white mb-12 uppercase tracking-tighter leading-tight">
                        Projenizi Birlikte <br className="hidden md:block"/> Hayata Geçirelim
                    </h2>

                    <Link to="/about-contact">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-[#0F3A5F] px-16 py-6 rounded-2xl font-black text-xl uppercase tracking-widest shadow-xl hover:bg-[#F1F5F9] transition-all flex items-center gap-4 group"
                        >
                            İletişime Geçin
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </motion.button>
                    </Link>
                </div>

                {/* Arka plan dekoratif doku */}
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                    <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(45deg, #white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                </div>
            </section>
        </div>
    );
};

export default HomePage;