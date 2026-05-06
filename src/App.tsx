/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Instagram, Smartphone as WhatsApp, ChevronRight, Star, Menu, X, ArrowRight, Sparkles } from 'lucide-react';

// --- Components ---

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        
        // Ring follows with slight lag via CSS transition
        ringRef.current.style.left = `${e.clientX}px`;
        ringRef.current.style.top = `${e.clientY}px`;
      }
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        className={`custom-cursor ${isHovered ? 'scale-50' : 'scale-100'}`}
      />
      <div 
        ref={ringRef} 
        className={`custom-cursor-ring ${isHovered ? 'w-14 h-14' : 'w-9 h-9'}`}
      />
    </>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Clínica', href: '#clinica' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 md:px-16 ${scrolled ? 'bg-brand-ivory/95 backdrop-blur-md py-4 border-b border-gold/20' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#" className="font-serif text-xl md:text-2xl tracking-[0.12em] uppercase text-brand-dark">
          Depil Laser Beauty
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="text-[12px] tracking-[0.18em] uppercase text-brand-dark opacity-70 hover:opacity-100 transition-opacity">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-dark" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-ivory z-[101] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <ul className="flex flex-col gap-8 mt-12">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-4xl text-brand-dark"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="grid md:grid-cols-2 w-full">
        <div className="px-6 md:px-16 flex flex-col justify-center z-10">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="section-tag"
          >
            Clínica Especializada em Depilação a Laser
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="hero-title text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-tight"
          >
            Sua pele livre,<br /><em className="italic text-gold">sempre impecável</em>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-gold-deep text-lg max-w-md leading-relaxed"
          >
            Experimente a liberdade definitiva com nossa tecnologia de laser indolor. Tratamentos personalizados para uma pele mais lisa e radiante.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex flex-wrap gap-6 items-center"
          >
            <a href="https://wa.me/55" target="_blank" className="btn-primary">Agendar Avaliação</a>
            <a href="#servicos" className="btn-ghost flex items-center gap-2">Ver Tratamentos <ArrowRight size={14} /></a>
          </motion.div>
        </div>

        {/* Hero Image / Decor */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="relative h-[60vh] md:h-screen w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-ivory via-transparent to-transparent z-10 md:block hidden" />
          <div className="w-full h-full bg-gradient-to-br from-gold/30 via-gold-light to-gold-deep/20 flex items-center justify-center">
             <div className="text-center opacity-40">
                <Sparkles size={80} className="mx-auto mb-4 text-gold" />
                <p className="font-serif italic text-2xl tracking-widest uppercase">Estética Avançada</p>
             </div>
          </div>
          
          {/* Decorative badge */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-10 right-10 w-32 h-32 border border-gold/30 rounded-full flex items-center justify-center text-center p-4 z-20 hidden md:flex"
          >
            <span className="text-[9px] uppercase tracking-widest text-gold-deep leading-tight">Tecnologia · Resultados · Confiança</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-16 hidden md:flex items-center gap-4">
        <div className="w-16 h-[1px] bg-gold origin-left animate-expand-line" />
        <span className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">Role para explorar</span>
      </div>
    </section>
  );
};

const InfiniteMarquee = () => {
  const items = ['Depilação a Laser', 'Limpeza de Pele', 'Peeling Químico', 'Microagulhamento', 'Bioestimuladores', 'Botox', 'Drenagem Linfática'];
  return (
    <div className="bg-brand-nude py-6 border-y border-gold/20 overflow-hidden">
      <div className="marquee-track flex gap-20">
        {[...items, ...items].map((item, idx) => (
          <span key={idx} className="flex items-center gap-4 text-gold-deep font-serif italic text-lg whitespace-nowrap">
            <span className="text-xs">✦</span> {item}
          </span>
        ))}
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      id: '01',
      title: 'Depilação a Laser',
      desc: 'Tecnologia de ponta para eliminação definitiva dos pelos de forma segura, eficaz e praticamente indolor para todos os tipos de pele.',
      price: 'Sob consulta'
    },
    {
      id: '02',
      title: 'Aesthetics Facial',
      desc: 'Tratamentos como Limpeza de Pele Profunda e Peeling para revitalizar sua pele, remover impurezas e devolver o viço natural.',
      price: 'Sob consulta'
    },
    {
      id: '03',
      title: 'Injetáveis & Bio',
      desc: 'Procedimentos de rejuvenescimento como Botox e Preenchimento, realizados com técnica apurada para resultados naturais e elegantes.',
      price: 'Sob consulta'
    }
  ];

  return (
    <section id="servicos" className="bg-brand-dark text-brand-ivory py-24 md:py-32 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <span className="section-tag text-gold-light">Nossos Serviços</span>
            <h2 className="section-title text-brand-ivory mb-0">Excelência em<br /><em className="italic text-gold">cada detalhe</em></h2>
          </div>
          <span className="font-serif text-8xl md:text-9xl text-white/5 leading-none hidden lg:block">BEAUTY</span>
        </div>

        <div className="grid md:grid-cols-3 gap-0.5 bg-white/10 border border-white/10">
          {services.map((service, idx) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-dark p-12 group relative overflow-hidden transition-all duration-500 hover:bg-white/[0.03]"
            >
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold to-gold-deep scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              <span className="text-gold-light text-[13px] tracking-widest font-serif mb-4 block">{service.id}</span>
              <h3 className="font-serif text-3xl mb-6">{service.title}</h3>
              <p className="text-white/50 leading-relaxed text-sm mb-10">{service.desc}</p>
              <p className="font-serif italic text-xl text-gold-light">{service.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ClinicSpace = () => {
  return (
    <section id="clinica" className="py-24 md:py-32 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <span className="section-tag">A Clínica</span>
        <h2 className="section-title">Ambiente <em>Exclusivo</em></h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[800px]">
        <div className="min-h-[300px] md:min-h-0 md:col-span-2 md:row-span-2 bg-gold-light rounded-sm flex items-center justify-center overflow-hidden group">
          <div className="w-full h-full bg-gradient-to-br from-gold-light to-gold-deep/20 flex flex-col items-center justify-center p-8 transition-transform duration-700 group-hover:scale-110">
             <div className="text-gold-deep text-4xl mb-4 italic font-serif">Laser Tech</div>
             <p className="text-center text-sm text-gold-deep/70">Equipamentos de última geração</p>
          </div>
        </div>
        <div className="md:col-span-2 bg-brand-nude rounded-sm flex items-center justify-center overflow-hidden group">
           <div className="w-full h-full bg-gradient-to-tr from-brand-nude to-gold/20 flex flex-col items-center justify-center p-8 transition-transform duration-700 group-hover:scale-110">
             <div className="text-gold-deep text-3xl mb-2 italic font-serif">Conforto</div>
             <p className="text-center text-sm text-gold-deep/70">Sala de espera climatizada</p>
          </div>
        </div>
        <div className="bg-gold-light rounded-sm flex items-center justify-center overflow-hidden group">
           <div className="w-full h-full bg-gradient-to-b from-transparent to-gold/10 flex flex-col items-center justify-center p-4 transition-transform duration-700 group-hover:scale-110">
             <div className="text-gold-deep text-xl mb-1 italic font-serif">Higiene</div>
          </div>
        </div>
        <div className="bg-brand-nude rounded-sm flex items-center justify-center overflow-hidden group">
          <div className="w-full h-full bg-gradient-to-t from-transparent to-gold/10 flex flex-col items-center justify-center p-4 transition-transform duration-700 group-hover:scale-110">
             <div className="text-gold-deep text-xl mb-1 italic font-serif">Private</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { text: "A depilação a laser da Depil Laser foi a melhor decisão que tomei. Resultados desde a primeira sessão e o atendimento é impecável!", author: "Carolina S. — Cliente Laser" },
    { text: "Fiz limpeza de pele e amei. A clínica é linda, limpa e me senti super segura. Especialistas de verdade!", author: "Marina P. — Estetica Facial" },
    { text: "Finalmente encontrei um lugar que entende de pele. O ambiente é super relaxante e profissional.", author: "Juliana R. — Cliente VIP" }
  ];
  
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="depoimentos" className="bg-brand-nude py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <span className="section-tag">O que dizem</span>
        <div className="flex justify-center gap-1 text-gold mb-8">
          {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
        </div>
        <div className="min-h-[200px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div 
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full"
            >
              <blockquote className="font-serif text-xl sm:text-2xl md:text-4xl italic font-light leading-relaxed mb-8">
                "{testimonials[current].text}"
              </blockquote>
              <cite className="text-[12px] tracking-[0.2em] uppercase text-gold-deep not-italic">
                {testimonials[current].author}
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${current === idx ? 'bg-gold-deep scale-125' : 'bg-gold/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contato" className="bg-brand-dark text-brand-ivory py-24 md:py-32 px-6 text-center overflow-hidden relative">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[120px] pointer-events-none" />
       
       <div className="relative z-10">
         <span className="section-tag text-gold-light">Agende seu horário</span>
         <h2 className="section-title text-brand-ivory">Pronta para sua<br /><em className="italic text-gold">transformação?</em></h2>
         <p className="text-white/50 max-w-lg mx-auto mb-12 leading-relaxed">
           Transforme sua rotina de cuidados. Entre em contato e agende sua avaliação personalizada para descobrir o melhor tratamento para sua pele.
         </p>
         <div className="flex flex-wrap justify-center gap-6">
           <a href="https://wa.me/55" target="_blank" className="bg-brand-ivory text-brand-dark px-12 py-4 flex items-center gap-3 uppercase text-[12px] tracking-widest hover:bg-gold hover:text-white transition-all">
             <WhatsApp size={18} /> WhatsApp
           </a>
           <a href="https://instagram.com" target="_blank" className="border border-white/20 text-white px-12 py-4 flex items-center gap-3 uppercase text-[12px] tracking-widest hover:border-gold hover:text-gold transition-all">
             <Instagram size={18} /> Instagram
           </a>
         </div>
       </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#120e08] py-20 px-6 md:px-16 text-white/40">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16 text-sm">
        <div className="md:col-span-1">
          <span className="font-serif text-white text-2xl uppercase tracking-widest mb-6 block">Depil Laser Beauty</span>
          <p className="leading-relaxed">Excelência e cuidado em cada detalhe para realçar sua beleza natural com segurança e tecnologia.</p>
        </div>
        <div>
          <h4 className="text-gold text-[11px] uppercase tracking-[0.2em] mb-6">Explore</h4>
          <ul className="flex flex-col gap-3">
            <li><a href="#sobre" className="hover:text-gold transition-colors">Sobre Nós</a></li>
            <li><a href="#servicos" className="hover:text-gold transition-colors">Tratamentos</a></li>
            <li><a href="#clinica" className="hover:text-gold transition-colors">A Clínica</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-gold text-[11px] uppercase tracking-[0.2em] mb-6">Contato</h4>
          <ul className="flex flex-col gap-3">
            <li>WhatsApp: (11) 99999-9999</li>
            <li>Email: contato@depillaser.com</li>
            <li>São Paulo, SP</li>
          </ul>
        </div>
        <div>
          <h4 className="text-gold text-[11px] uppercase tracking-[0.2em] mb-6">Social</h4>
          <div className="flex gap-4">
             <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-all"><Instagram size={16} /></a>
             <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:border-gold hover:text-gold transition-all"><WhatsApp size={16} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© 2025 Depil Laser Beauty CLINIC. Todos os direitos reservados.</p>
        <p className="uppercase tracking-widest opacity-50">Beauty & Skin Care Expertise</p>
      </div>
    </footer>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="relative">
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gold z-[110] origin-left" style={{ scaleX }} />
      
      <Navbar />
      
      <main>
        <Hero />
        <InfiniteMarquee />
        
        {/* About Simplified Inline */}
        <section id="sobre" className="grid md:grid-cols-2">
          <div className="h-[400px] md:h-[600px] bg-gradient-to-br from-gold via-gold-deep to-brand-dark flex items-center justify-center p-12 overflow-hidden group">
             <div className="text-white/20 font-serif italic text-7xl sm:text-8xl md:text-9xl tracking-tighter transition-transform duration-700 group-hover:scale-110">D.L.B</div>
          </div>
          <div className="p-8 sm:p-12 md:p-24 flex flex-col justify-center">
            <span className="section-tag">A Clínica</span>
            <h2 className="section-title">Ciência e <em>Arte Beauty</em></h2>
            <p className="text-gold-deep leading-relaxed mb-8 text-sm sm:text-base">
              Na Depil Laser Beauty, acreditamos que a beleza é uma jornada única. Combinamos a mais alta tecnologia em depilação a laser com protocolos estéticos avançados para garantir que você se sinta radiante em sua própria pele.
            </p>
            <div className="flex gap-8 sm:gap-12 border-t border-gold/20 pt-8 mt-4">
              <div>
                <span className="font-serif text-4xl text-gold-deep block">10+</span>
                <span className="text-[10px] uppercase tracking-widest text-gold/60">Anos de Histórias</span>
              </div>
              <div>
                <span className="font-serif text-4xl text-gold-deep block">5k+</span>
                <span className="text-[10px] uppercase tracking-widest text-gold/60">Vidas Transformadas</span>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <ClinicSpace />
        <Testimonials />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
