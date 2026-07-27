import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Star, Menu, Flame, Dumbbell, User, Quote, MessageCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
const portrait = "/images/amanda-portrait.png";
const office1 = "/images/amanda-office-1.png";
const office2 = "/images/amanda-office-2.png";
const working = "/images/amanda-working.png";
const bgFruits = "/images/background-fruits.png";
const ubaBrand = "/images/uba-brand.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const Blob = ({ className, color = "bg-primary/20", delay = 0, style }: { className?: string; color?: string; delay?: number; style?: any }) => (
  <motion.div
    animate={{
      scale: [1, 1.1, 1],
      rotate: [0, 5, 0],
      borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 60% 30% 70% 40%", "40% 60% 70% 30% / 40% 50% 60% 50%"],
    }}
    transition={{
      duration: 15,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
    style={style}
    className={`absolute blur-2xl ${color} ${className}`}
  />
);

function Index() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const philosophyRef = useRef<HTMLElement>(null);
  const specialtiesRef = useRef<HTMLElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 24,
        y: (e.clientY / window.innerHeight - 0.5) * 24,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-background overflow-x-hidden selection:bg-primary/20">
      {/* Background Decor - Parallax Image Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div 
          style={{ 
            y: useTransform(smoothProgress, [0, 1], [0, -300]),
            scale: 1.1
          }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={bgFruits} 
            alt="" 
            className="w-full h-full object-cover opacity-15 mix-blend-multiply"
          />
        </motion.div>

        {/* Floating Blobs for extra depth */}
        <motion.div 
          style={{ 
            x: mousePosition.x * 0.5, 
            y: useTransform(smoothProgress, [0, 1], [0, -200]) 
          }}
          className="absolute top-0 right-0 w-[80%] h-[90%] bg-gradient-to-br from-secondary/30 via-primary/10 to-transparent blur-[140px] rounded-bl-[40%] opacity-40" 
        />
        <motion.div 
          style={{ 
            x: -mousePosition.x * 0.3, 
            y: useTransform(smoothProgress, [0, 1], [0, 150]) 
          }}
          className="absolute -bottom-[10%] -left-[10%] w-[60%] h-[70%] bg-gradient-to-tr from-primary/20 to-transparent blur-[120px] rounded-tr-[50%] opacity-30" 
        />
        
      </div>




      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
          </div>
          <span className="text-foreground text-sm font-semibold tracking-widest">AMANDA AQUINO</span>
        </motion.div>
        
        <div className="hidden md:flex items-center gap-10">
          <button onClick={() => scrollToSection(philosophyRef)} className="text-[11px] uppercase tracking-widest font-medium hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0">Sobre</button>
          <button onClick={() => scrollToSection(specialtiesRef)} className="text-[11px] uppercase tracking-widest font-medium hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0">Serviços</button>
          <button onClick={() => scrollToSection(reviewsRef)} className="text-[11px] uppercase tracking-widest font-medium hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0">Avaliações</button>
          <button onClick={() => scrollToSection(contactRef)} className="text-[11px] uppercase tracking-widest font-medium hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0">Contato</button>
          <a 
            href="https://wa.me/message/EQXIRCUGMABNA1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-full text-[10px] tracking-widest uppercase font-semibold transition-all hover:bg-primary flex items-center gap-2"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Agendar
          </a>
        </div>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-foreground"
        >
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      {/* Hero Section - Matching the Reference Design */}
      <section className="relative min-h-screen flex items-center px-6 lg:px-20 z-10 pt-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: useTransform(smoothProgress, [0, 0.2], [0, -100]) }}
            className="lg:col-span-5 relative z-20"
          >
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="w-12 h-[2px] bg-secondary mb-8 origin-left" 
            />
            <h1 className="text-5xl lg:text-8xl font-semibold leading-[1.05] mb-8 text-foreground tracking-tight">
              Nutrição <br />
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="text-primary font-medium italic block"
              >
                Inteligente
              </motion.span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="text-muted-foreground text-lg mb-12 font-light leading-relaxed max-w-sm"
            >
              Equilíbrio, performance e ciência para transformar sua relação com a comida e seu corpo.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="https://wa.me/message/EQXIRCUGMABNA1"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(var(--primary), 0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary text-primary-foreground px-12 py-6 rounded-full text-[11px] tracking-[0.2em] uppercase font-bold shadow-xl shadow-primary/20 flex items-center gap-3"
              >
                <MessageCircle className="w-4 h-4" />
                Iniciar jornada
              </motion.a>
              <motion.a
                href="https://www.instagram.com/nutriamanda.aquino"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white/50 backdrop-blur-md border border-border/50 text-foreground px-12 py-6 rounded-full text-[11px] tracking-[0.2em] uppercase font-bold flex items-center gap-3 transition-colors hover:bg-white/80"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                Instagram
              </motion.a>
            </motion.div>
          </motion.div>

          <div className="lg:col-span-7 relative flex justify-center perspective-[2000px]">
            <motion.div
              style={{
                y: useTransform(smoothProgress, [0, 0.4], [0, -150]),
                rotateY: useTransform(smoothProgress, [0, 0.4], [0, 12]),
                rotateX: useTransform(smoothProgress, [0, 0.4], [0, -8]),
                x: mousePosition.x * 0.4,
              }}
              className="relative w-full max-w-[500px] aspect-[1/1.4] overflow-hidden rounded-[18rem] border-[12px] border-white shadow-2xl z-10"
            >
              <motion.img
                initial={{ scale: 1.2, filter: "blur(20px)" }}
                whileInView={{ scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                src={portrait}
                alt="Amanda Aquino"
                className="w-full h-full object-cover"
                style={{
                  scale: useTransform(smoothProgress, [0, 0.5], [1, 1.15]),
                  y: useTransform(smoothProgress, [0, 0.5], [0, 50]),
                }}
              />
            </motion.div>
            
            {/* Multi-layered parallax floating elements */}
            <motion.div
              style={{ 
                y: useTransform(smoothProgress, [0, 0.5], [0, -180]), 
                x: mousePosition.x * 0.8
              }}
              animate={{ rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-48 h-48 bg-secondary/40 blur-3xl rounded-full z-0"
            />
            <motion.div
              style={{ 
                y: useTransform(smoothProgress, [0, 0.5], [0, 120]), 
                x: mousePosition.x * -0.5
              }}
              animate={{ rotate: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/25 blur-3xl rounded-full z-0"
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section ref={philosophyRef} className="py-40 px-6 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
             <div className="order-2 lg:order-1 relative perspective-[1500px] py-20">
                <motion.div 
                  initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)', scale: 1.1 }}
                  whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, margin: "-100px" }}
                  style={{
                    y: useTransform(smoothProgress, [0.1, 0.6], [80, -80]),
                    rotateX: useTransform(smoothProgress, [0.1, 0.6], [10, -10]),
                    x: mousePosition.x * 0.3
                  }}
                  className="rounded-[10rem] overflow-hidden aspect-[4/5] border-[10px] border-white shadow-3xl relative z-10"
                >
                  <motion.img 
                    src={working} 
                    style={{ scale: useTransform(smoothProgress, [0.1, 0.6], [1.2, 1]) }}
                    className="w-full h-full object-cover" 
                    alt="Atendimento" 
                  />
                </motion.div>
                <motion.div
                  style={{ 
                    y: useTransform(smoothProgress, [0.1, 0.6], [120, -180]),
                    x: mousePosition.x * 0.6 + 40
                  }}
                  className="absolute -bottom-4 -right-12 bg-white/95 backdrop-blur-2xl p-10 rounded-[4rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-white/50 max-w-[320px] z-20"
                >
                  <Quote className="text-primary/40 w-12 h-12 mb-6" />
                  <p className="text-base font-medium italic leading-relaxed text-foreground tracking-tight">
                    "A nutrição não é sobre restrição, mas sobre expansão de vida."
                  </p>
                </motion.div>
             </div>
             
             <div className="order-1 lg:order-2">
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl lg:text-5xl font-semibold mb-10 leading-tight text-foreground"
                >
                  Uma escuta <br /><span className="text-primary italic font-medium">atenta</span> e sem julgamentos.
                </motion.h2>
                <div className="space-y-8">
                  {[
                    { title: "Personalização Extrema", desc: "Cada detalhe do plano é desenhado para sua rotina real." },
                    { title: "Abordagem Humanizada", desc: "Foco no comportamento e na relação com o alimento." },
                    { title: "Resultados Duradouros", desc: "Ciência aplicada para transformações que permanecem." }
                  ].map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.2 }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <h3 className="text-lg font-medium mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="text-muted-foreground font-light leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>
      
      
      {/* Clinic View - Using office-2 image for depth */}
      <section className="py-32 relative overflow-hidden bg-white/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block w-12 h-[2px] bg-secondary mb-6 mx-auto" 
            />
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl lg:text-4xl font-semibold text-foreground leading-tight max-w-2xl mx-auto"
            >
              Um espaço criado para inspirar <span className="italic text-primary">saúde</span>, <br />
              equilíbrio e qualidade de vida.
            </motion.h2>
          </div>

          <motion.div 
            style={{ y: useTransform(smoothProgress, [0.2, 0.5], [100, -100]) }}
            className="rounded-[4rem] overflow-hidden aspect-[21/9] shadow-2xl border-[8px] border-white relative group"
          >
            <img src={office2} alt="Clínica UBÁ Interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500" />
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section - Google Reviews Inspired */}
      <section ref={reviewsRef} className="py-40 px-6 lg:px-20 relative overflow-hidden bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <div className="w-12 h-[2px] bg-secondary mb-6" />
              <h2 className="text-4xl lg:text-5xl font-semibold text-foreground leading-tight">
                O que dizem sobre <br />
                o <span className="italic text-primary">acompanhamento</span>.
              </h2>
            </div>
            <div className="flex items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-border/40">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">5.0</span>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
              <div className="h-10 w-[1px] bg-border mx-2" />
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Google Reviews</span>
                <span className="text-sm font-medium text-foreground italic">Excelência comprovada</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Roberta De Salles Guarnieri",
                date: "5 meses atrás",
                content: "A Amanda é uma profissional sensacional! Super atenciosa, te ouve sem julgamentos! Além das consultas, te da suporte sempre que você precisa!",
                initial: "R"
              },
              {
                name: "Rosangela Marinone",
                date: "4 meses atrás",
                content: "A Amanda é uma profissional competente e coerente no que propõe. Consegue equilibrar bem alimentação saudável com o prazer de comer, sem perder de vista os objetivos do paciente.",
                initial: "R"
              },
              {
                name: "Eloá Sgrignoli Fuganholi",
                date: "2 meses atrás",
                content: "A Amanda é uma profissional muitíssimo excelente. Consegui, pela primeira vez na vida, seguir uma dieta e ficar feliz com isso. Além de conseguir voltar a me reconhecer no meu corpo, isso não tem valor.",
                initial: "E"
              }
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                style={{
                  y: useTransform(smoothProgress, [0.4 + (i * 0.05), 0.7 + (i * 0.05)], [0, -60]),
                  x: mousePosition.x * (0.2 + (i * 0.1))
                }}
                className="bg-white p-10 rounded-[3rem] shadow-sm border border-border/40 flex flex-col justify-between hover:shadow-xl hover:shadow-primary/5 transition-all group"
              >
                <div>
                  <div className="flex gap-1 mb-6 text-yellow-400">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
                  </div>
                  <p className="text-muted-foreground font-light leading-relaxed italic mb-8">
                    "{review.content}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{review.name}</h4>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties - Modern Grid inspired by the bottom of the reference */}
      <section ref={specialtiesRef} className="py-40 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-background to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-20 mb-20 relative z-10">
          <div className="w-12 h-[2px] bg-secondary mb-6 mx-auto" />
          <h2 className="text-4xl font-semibold text-center text-foreground">Foco em sua <span className="italic text-primary">evolução</span>.</h2>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {[
            { title: "Emagrecimento", icon: <Flame className="w-6 h-6" />, color: "bg-primary" },
            { title: "Esportiva", icon: <Dumbbell className="w-6 h-6" />, color: "bg-secondary" },
            { title: "Hipertrofia", icon: <Star className="w-6 h-6" />, color: "bg-primary" },
            { title: "Saúde Mental", icon: <User className="w-6 h-6" />, color: "bg-accent" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              style={{
                y: useTransform(smoothProgress, [0.3 + (i * 0.05), 0.6 + (i * 0.05)], [0, -40]),
                x: mousePosition.x * (0.3 - (i * 0.1))
              }}
              className="group bg-muted/30 rounded-[3rem] p-10 flex flex-col items-center text-center transition-all hover:bg-white hover:shadow-2xl hover:shadow-primary/5"
            >
              <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 transition-transform group-hover:rotate-6`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                Abordagem personalizada para atingir seus objetivos com saúde e consistência.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-60 px-6 lg:px-20 text-center relative overflow-hidden">
         <Blob className="w-[1000px] h-[1000px] -bottom-1/2 left-1/2 -translate-x-1/2 opacity-20" color="bg-secondary/30" />
         <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative z-10 max-w-4xl mx-auto"
         >
            <h2 className="text-5xl lg:text-7xl font-semibold mb-12 leading-tight text-foreground">
              Pronto para escrever seu <br />
              <span className="italic text-primary">novo capítulo</span>?
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
               <a 
                 href="https://wa.me/message/EQXIRCUGMABNA1" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="bg-primary text-primary-foreground px-12 py-6 rounded-full text-sm tracking-[0.2em] uppercase transition-all hover:scale-105 shadow-xl shadow-primary/20 flex items-center gap-3"
               >
                  <MessageCircle className="w-5 h-5" />
                  Agendar Consulta
               </a>
               <a 
                 href="https://www.instagram.com/nutriamanda.aquino" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="bg-white/50 backdrop-blur-md border border-border px-12 py-6 rounded-full text-sm tracking-[0.2em] uppercase transition-all hover:bg-white/80 flex items-center gap-3"
               >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  Instagram
               </a>
            </div>
         </motion.div>
      </section>

      {/* Footer */}
      <footer ref={contactRef} className="py-20 px-6 lg:px-20 border-t border-border/40 bg-white/30 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h4 className="text-xl tracking-widest font-light mb-6">AMANDA AQUINO</h4>
            <p className="text-muted-foreground font-light max-w-xs leading-relaxed">
              Transformando vidas através de uma nutrição consciente e baseada em evidências.
            </p>
          </div>
          <div>
            <h5 className="text-xs uppercase tracking-widest font-bold mb-6 text-primary">Santos, SP</h5>
            <p className="text-sm font-light text-muted-foreground leading-relaxed">
              Helbor Offices Vila Rica<br />
              Av. Conselheiro Nébias, 754
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="text-xs uppercase tracking-widest font-bold mb-6 text-primary">Social</h5>
            <a 
              href="https://www.instagram.com/nutriamanda.aquino" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <span className="text-sm font-light">@nutriamanda.aquino</span>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border/20 flex justify-between items-center text-[10px] uppercase tracking-widest text-muted-foreground/50">
           <p>© 2026 Todos os direitos reservados</p>
           <p>Design Editorial Premium</p>
        </div>
      </footer>
    </div>
  );
}
