import { motion } from "framer-motion";
import {
  ArrowRight, MessageCircle, Instagram, Sparkles, Smartphone,
  Zap, Globe, Rocket, Check, Star, Code2, Layers, Palette,
} from "lucide-react";
import heroMockup from "@/assets/hero-mockup.png";

const WHATSAPP = "https://wa.me/5500000000000";
const INSTAGRAM = "https://instagram.com/";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between glass-strong rounded-b-2xl">
          <a href="#" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="w-8 h-8 rounded-lg bg-gradient-primary glow flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </span>
            NeonSites
          </a>
          <nav className="hidden md:flex gap-8 text-sm text-muted-foreground">
            <a href="#servicos" className="hover:text-foreground transition">Serviços</a>
            <a href="#planos" className="hover:text-foreground transition">Planos</a>
            <a href="#contato" className="hover:text-foreground transition">Contato</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-strong hover:scale-105 transition">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={WHATSAPP} className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold hover:scale-105 transition">
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-hero grid-bg">
        <div className="glow-orb w-[500px] h-[500px] -top-40 -left-40" style={{ background: "var(--violet)" }} />
        <div className="glow-orb w-[600px] h-[600px] top-20 -right-60" style={{ background: "var(--neon)" }} />

        <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-muted-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Disponível para novos projetos
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Transformo ideias em <span className="text-gradient">sites que vendem</span> todos os dias.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Landing pages profissionais para produtos, eventos e negócios que querem gerar mais clientes e mais vendas.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#planos" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-semibold glow hover:scale-105 transition">
                Ver Planos <ArrowRight className="w-4 h-4" />
              </a>
              <a href={WHATSAPP} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-strong font-semibold hover:bg-secondary transition">
                <MessageCircle className="w-4 h-4" /> Chamar no WhatsApp
              </a>
            </div>
            <div className="mt-12 flex gap-8 text-sm">
              <div><div className="text-2xl font-bold text-gradient">+80</div><div className="text-muted-foreground">projetos</div></div>
              <div><div className="text-2xl font-bold text-gradient">5.0</div><div className="text-muted-foreground flex items-center gap-1"><Star className="w-3 h-3 fill-current" /> avaliação</div></div>
              <div><div className="text-2xl font-bold text-gradient">24h</div><div className="text-muted-foreground">entrega rápida</div></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="absolute inset-0 bg-gradient-primary blur-3xl opacity-30 rounded-full" />
            <img src={heroMockup} alt="Mockup landing page premium" width={1280} height={1024} className="relative w-full animate-float drop-shadow-2xl" />
          </motion.div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-24 relative">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">Por que escolher um site <span className="text-gradient">premium</span></h2>
            <p className="mt-4 text-muted-foreground">Cada detalhe pensado para gerar confiança e converter visitantes em clientes.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, title: "Site moderno", desc: "Design atualizado seguindo tendências premium." },
              { icon: Zap, title: "Carregamento rápido", desc: "Performance que mantém o cliente engajado." },
              { icon: Smartphone, title: "Mobile perfeito", desc: "Experiência impecável em qualquer tela." },
              { icon: Instagram, title: "Integração Instagram", desc: "Mostre seu portfólio direto da rede." },
              { icon: MessageCircle, title: "Botão WhatsApp", desc: "Cliente fala com você em 1 toque." },
              { icon: Rocket, title: "Alta conversão", desc: "Estrutura validada para gerar vendas." },
            ].map((f, i) => (
              <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                className="glass rounded-2xl p-6 hover:-translate-y-1 hover:glow transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <f.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicos" className="py-24 relative overflow-hidden">
        <div className="glow-orb w-[400px] h-[400px] top-20 left-1/4" style={{ background: "var(--violet)" }} />
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center relative">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Seu negócio merece uma <span className="text-gradient">presença profissional.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              Crio páginas que combinam design moderno, performance e estratégia de conversão. Tudo pensado para o seu cliente clicar e comprar.
            </p>
            <a href="#planos" className="mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all">
              Ver planos <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Globe, t: "Landing Pages" },
              { icon: Layers, t: "Páginas de Produto" },
              { icon: Code2, t: "Eventos e Lançamentos" },
              { icon: Palette, t: "Páginas de Vendas" },
              { icon: Rocket, t: "Sites para Delivery" },
              { icon: Sparkles, t: "Tráfego Pago" },
            ].map((s, i) => (
              <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                className="glass rounded-xl p-5 flex items-center gap-3 hover:bg-secondary transition">
                <s.icon className="w-5 h-5 text-primary" />
                <span className="font-medium">{s.t}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projetos" className="py-24 relative">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">Projetos que <span className="text-gradient">geram resultado</span></h2>
            <p className="mt-4 text-muted-foreground">Uma amostra do que posso criar para o seu negócio.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { hue: 230, title: "Restaurante Premium", tag: "Delivery" },
              { hue: 295, title: "Lançamento Curso", tag: "Infoproduto" },
              { hue: 200, title: "Loja de Tênis", tag: "E-commerce" },
              { hue: 270, title: "Clínica Estética", tag: "Serviços" },
              { hue: 250, title: "Evento VIP", tag: "Inscrição" },
              { hue: 320, title: "Imobiliária", tag: "Captação" },
            ].map((p, i) => (
              <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden glass cursor-pointer">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                  style={{ background: `radial-gradient(circle at 30% 30%, oklch(0.7 0.25 ${p.hue}), oklch(0.2 0.05 ${p.hue}))` }} />
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <span className="text-xs text-primary font-semibold">{p.tag}</span>
                  <h3 className="text-xl font-bold mt-1">{p.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href={INSTAGRAM} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-strong font-semibold hover:scale-105 transition">
              <Instagram className="w-4 h-4" /> Ver mais no Instagram
            </a>
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="planos" className="py-24 relative overflow-hidden">
        <div className="glow-orb w-[500px] h-[500px] top-1/3 right-0" style={{ background: "var(--neon)" }} />
        <div className="mx-auto max-w-7xl px-6 relative">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold">Escolha seu <span className="text-gradient">plano</span></h2>
            <p className="mt-4 text-muted-foreground">Soluções para cada momento do seu negócio.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Básico", price: "297", featured: false, cta: "EU QUERO ESSE",
                features: ["Landing page simples", "Botão WhatsApp", "100% responsivo", "Até 3 seções", "Entrega em 3 dias"],
              },
              {
                name: "Profissional", price: "697", featured: true, cta: "MAIS ESCOLHIDO",
                features: ["Design premium", "Animações avançadas", "Integração Instagram", "Múltiplas seções", "SEO básico", "Formulário de contato"],
              },
              {
                name: "Gestão", price: "1.297", featured: false, cta: "QUERO VENDER MAIS",
                features: ["Tudo do Profissional", "Atualizações mensais", "Suporte prioritário", "Gestão de conteúdo", "Hospedagem inclusa", "Análise de métricas"],
              },
            ].map((p, i) => (
              <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className={`relative rounded-3xl p-8 ${p.featured ? "bg-gradient-card glow-violet border-2 border-primary/40 scale-105" : "glass"}`}>
                {p.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold">
                    MAIS ESCOLHIDO
                  </div>
                )}
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-sm text-muted-foreground">R$</span>
                  <span className="text-5xl font-bold text-gradient">{p.price}</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={WHATSAPP} className={`mt-8 block text-center px-6 py-3.5 rounded-xl font-bold transition hover:scale-105 ${
                  p.featured ? "bg-gradient-primary text-primary-foreground glow" : "glass-strong"
                }`}>
                  {p.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* URGENCY */}
      <section className="py-24">
        <motion.div {...fadeUp} className="mx-auto max-w-4xl px-6 text-center glass-strong rounded-3xl p-12 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-primary opacity-10" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Seu concorrente <span className="text-gradient">já está vendendo</span> online.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Enquanto você pensa, outros negócios aparecem primeiro e fecham clientes todos os dias. Não fique para trás.
            </p>
            <a href={WHATSAPP} className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-primary text-primary-foreground font-bold glow animate-pulse-glow">
              Quero meu site agora <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 grid md:grid-cols-[200px_1fr] gap-10 items-center">
          <motion.div {...fadeUp} className="relative w-48 h-48 rounded-3xl bg-gradient-primary glow-violet flex items-center justify-center mx-auto">
            <div className="absolute inset-1 rounded-3xl bg-card flex items-center justify-center text-6xl font-bold text-gradient">
              N
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <span className="text-sm text-primary font-semibold">SOBRE</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Foco em resultado, não em "site bonito".</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Desenvolvedor focado em criar páginas modernas que ajudam empresas a vender mais. Cada projeto é único, estratégico e pronto para converter.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contato" className="py-32 relative overflow-hidden bg-hero">
        <div className="glow-orb w-[600px] h-[600px] top-0 left-1/2 -translate-x-1/2" style={{ background: "var(--violet)" }} />
        <motion.div {...fadeUp} className="relative mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Vamos criar seu <span className="text-gradient">projeto?</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">Me chama agora e em minutos você tem um orçamento.</p>
          <a href={WHATSAPP} className="mt-10 inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-primary text-primary-foreground text-lg font-bold glow animate-pulse-glow hover:scale-105 transition">
            <MessageCircle className="w-6 h-6" /> Falar no WhatsApp
          </a>
          <div className="mt-8">
            <a href={INSTAGRAM} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              <Instagram className="w-4 h-4" /> @neonsites
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="py-10 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-primary" />
            <span className="font-semibold text-foreground">NeonSites</span>
          </div>
          <p>© {new Date().getFullYear()} — Sites criados para vender.</p>
        </div>
      </footer>
    </div>
  );
}
