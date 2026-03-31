import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Phone, MapPin, MessageSquare, Code2, Mail, Building2, Smartphone, MessageCircle } from 'lucide-react';
import ContactInfoCard from '@/components/ContactInfoCard';

const AboutContact = () => {
    return (
        <div className="bg-background min-h-screen">
            <Helmet>
                <title>Kurumsal ve İletişim - Eltaş Yapı & Mühendislik</title>
                <meta name="description" content="Eltaş Yapı hakkında kurumsal bilgiler ve iletişim kanalları." />
            </Helmet>

            {/* Header Bölümü */}
            <section className="relative py-24 md:py-32 overflow-hidden border-b border-construction-silver bg-gradient-to-b from-construction-platinum to-background">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <span className="text-construction-DEFAULT font-bold uppercase tracking-[0.4em] text-xs mb-6 block">
                            Çeyrek Asırlık Güven
                        </span>
                        <h1 className="text-5xl md:text-7xl font-light text-construction-navy mb-8 leading-tight tracking-tighter">
                            Geleceği <span className="text-construction-DEFAULT font-bold italic">Mühendislik</span> İle Şekillendiriyoruz
                        </h1>
                        <p className="text-xl text-construction-steel leading-relaxed font-light max-w-2xl mx-auto">
                            2005'ten bu yana, modern mimariyi teknik mükemmeliyetle birleştirerek şehrin silüetine değer katan yapılar inşa ediyoruz.
                        </p>
                    </motion.div>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-construction-DEFAULT/5 blur-[120px] rounded-full" />
            </section>

            <section className="py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

                        {/* Sol Kolon: Dijital Çözümler */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-white rounded-xl border border-construction-silver text-construction-DEFAULT shadow-sm">
                                    <Code2 className="w-7 h-7" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-construction-navy uppercase tracking-tight">Dijital Çözümler</h2>
                                    <div className="h-1 w-12 bg-construction-accent mt-1" />
                                </div>
                            </div>

                            <p className="text-construction-steel text-lg leading-relaxed font-light">
                                Bu platformun mimarisi ve dijital tasarımı hakkında bilgi almak için doğrudan geliştirici ile iletişime geçebilirsiniz.
                            </p>

                            <div className="grid gap-6">
                                <a href="mailto:balaban1447@gmail.com" className="block transition-transform hover:scale-[1.01] active:scale-[0.99]">
                                    <ContactInfoCard
                                        icon={Mail}
                                        title="Teknik Yazışma"
                                        value="balaban1447@gmail.com"
                                        variant="light"
                                    />
                                </a>

                                <a href="https://wa.me/905459266026" target="_blank" rel="noopener noreferrer" className="block transition-transform hover:scale-[1.01] active:scale-[0.99]">
                                    <ContactInfoCard
                                        icon={MessageSquare}
                                        title="Proje WhatsApp"
                                        value="+90 545 926 60 26"
                                        variant="light"
                                    />
                                </a>
                            </div>
                        </motion.div>

                        {/* Sağ Kolon: Eltaş Yapı Kurumsal */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-white rounded-xl border border-construction-silver text-construction-DEFAULT shadow-sm">
                                    <Building2 className="w-7 h-7" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-construction-navy uppercase tracking-tight">Kurumsal İletişim</h2>
                                    <div className="h-1 w-12 bg-construction-accent mt-1" />
                                </div>
                            </div>

                            <p className="text-construction-steel text-lg leading-relaxed font-light">
                                Projelerimiz ve mühendislik çözümlerimiz hakkında detaylı bilgi için genel merkezimizle irtibata geçin.
                            </p>

                            <div className="grid gap-6">
                                {/* WhatsApp Tıklanabilir Alan */}
                                <a href="https://wa.me/905324100737" target="_blank" rel="noopener noreferrer" className="block transition-transform hover:scale-[1.01] active:scale-[0.99]">
                                    <ContactInfoCard
                                        icon={MessageCircle}
                                        title="WhatsApp Hattı"
                                        value="+90 532 410 0737"
                                    />
                                </a>

                                {/* Konum Tıklanabilir Alan */}
                          <a href="https://www.google.com/maps/place//@39.9842649,32.9260004,14.25z/data=!4m6!1m5!3m4!2zMznCsDU4JzUzLjgiTiAzMsKwNTYnMDkuMyJF!8m2!3d39.981617!4d32.9359131?hl=tr&entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="block transition-transform hover:scale-[1.01] active:scale-[0.99]">
                              <ContactInfoCard
                                  icon={MapPin}
                                  title="Genel Merkez"
                                  value="Altındağ, Ankara"
                              />
                          </a>
                            </div>

                            {/* Harita */}
                            <div className="relative group mt-8">
                                <div className="absolute -inset-1 bg-construction-DEFAULT/10 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                                <div className="relative bg-white p-2 rounded-2xl border border-construction-silver h-[300px] overflow-hidden shadow-lg">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.2312345678!2d32.694!3d39.946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDU2JzQ1LjYiTiAzMsKwNDEnMzguNCJF!5e0!3m2!1str!2str!4v1234567890"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        loading="lazy"
                                        className="grayscale contrast-100 hover:grayscale-0 transition-all duration-700 rounded-xl"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutContact;