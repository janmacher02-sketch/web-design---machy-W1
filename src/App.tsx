import { motion } from 'motion/react';
import { ArrowRight, Cpu, PenTool, Settings, CheckCircle, Code, Database, Layers, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-50 font-sans selection:bg-emerald-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
              <div className="w-2 h-2 bg-zinc-950 rounded-full" />
            </div>
            Macher<span className="text-zinc-500 font-medium">Eng</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#sluzby" className="hover:text-zinc-50 transition-colors">Služby</a>
            <a href="#vyhody" className="hover:text-zinc-50 transition-colors">Proč já</a>
            <a href="#produkty" className="hover:text-zinc-50 transition-colors">Produkty</a>
          </div>
          <button className="bg-zinc-100 text-zinc-950 px-4 py-2 rounded-full text-sm font-semibold hover:bg-white transition-colors">
            Kontaktovat
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-zinc-300 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for remote projects
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.05] mb-8"
          >
            Konstrukce potkává <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Umělou Inteligenci
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
          >
            Spojuji 10 let praxe v CATIA s moderními AI nástroji. Navrhuji speciální stroje a automatizuji engineering workflow, abyste ušetřili čas a eliminovali chyby.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-zinc-100 text-zinc-950 font-semibold hover:bg-white transition-colors flex items-center justify-center gap-2">
              Probrat spolupráci <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 bg-white/5 text-zinc-100 font-semibold hover:bg-white/10 transition-colors">
              Prozkoumat služby
            </button>
          </motion.div>
        </div>
      </section>

      {/* Value Prop / About */}
      <section id="vyhody" className="py-24 px-6 border-t border-white/5 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                Nejsem jen běžný konstruktér.
              </h2>
              <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                Většina konstruktérů tráví hodiny manuálním klikáním, exporty a kontrolou chyb. Já věřím, že inženýr má tvořit, ne dělat rutinu.
              </p>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                Kombinuji hluboké znalosti strojírenství (jigs, fixtures, speciální stroje) s programováním a AI. Výsledek? Rychlejší dodání, nulové chyby v dokumentaci a moderní přístup k vývoji.
              </p>
              
              <div className="flex flex-col gap-4">
                {[
                  "10 let praxe v CAD (CATIA)",
                  "Vývoj vlastních automatizačních skriptů",
                  "Implementace AI do firemních procesů",
                  "100% remote spolupráce"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-zinc-300">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-[2rem] border border-white/10 bg-zinc-900/50 p-8 relative overflow-hidden">
                {/* Abstract tech visualization */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                
                <div className="relative h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                      <Layers className="w-7 h-7 text-emerald-400" />
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-zinc-800 text-xs font-mono text-zinc-400 border border-white/5">
                      CAD_MODEL_V2.CATPart
                    </div>
                  </div>
                  
                  <div className="space-y-4 bg-zinc-950/80 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mb-2">
                      <span>Processing Workflow</span>
                      <span className="text-emerald-400">100%</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-emerald-500 rounded-full"></div>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-mono text-emerald-400 mt-4">
                      <Zap className="w-4 h-4" /> Workflow optimized by AI
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section id="sluzby" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Komplexní řešení pro výrobu</h2>
            <p className="text-zinc-400 text-lg max-w-2xl">Od prvotního návrhu v CADu až po nasazení AI nástrojů, které zrychlí váš celý inženýrský tým.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className="md:col-span-2 rounded-[2rem] border border-white/10 bg-zinc-900/30 p-8 hover:bg-zinc-900/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 mb-6">
                <PenTool className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">CAD Konstrukce & Design</h3>
              <p className="text-zinc-400 mb-6 max-w-md">
                Profesionální návrh přípravků, jigů, fixtures a speciálních zařízení v CATIA. Precizní technická dokumentace připravená pro výrobu.
              </p>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Svařovací a montážní přípravky</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Úpravy výkresů a 3D modelů</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Zakázková výroba</li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="rounded-[2rem] border border-white/10 bg-zinc-900/30 p-8 hover:bg-zinc-900/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 mb-6">
                <Settings className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Automatizace</h3>
              <p className="text-zinc-400 mb-6">
                Skriptování a automatizace opakovaných úloh. Batch exporty (PDF, STEP, DXF) a automatická kontrola BOM.
              </p>
            </div>

            {/* Service 3 */}
            <div className="rounded-[2rem] border border-white/10 bg-zinc-900/30 p-8 hover:bg-zinc-900/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 mb-6">
                <Cpu className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">AI pro Engineering</h3>
              <p className="text-zinc-400 mb-6">
                Konzultace a zavádění AI nástrojů do konstrukčních oddělení pro zrychlení rešerší a návrhů.
              </p>
            </div>

            {/* Service 4 */}
            <div className="md:col-span-2 rounded-[2rem] border border-white/10 bg-zinc-900/30 p-8 hover:bg-zinc-900/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center border border-orange-500/30 mb-6">
                <Code className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Vývoj interních nástrojů</h3>
              <p className="text-zinc-400 mb-6 max-w-md">
                Tvorba custom dashboardů, checkerů a workflow aplikací na míru vaší firmě. Propojení CAD dat s firemními systémy.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">Python</span>
                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">CATIA Macros</span>
                <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300">Web Apps</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Products / Micro SaaS */}
      <section id="produkty" className="py-24 px-6 border-t border-white/5 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-medium text-emerald-400 mb-6">
            <Database className="w-3 h-3" /> Připravuji
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Digitální produkty pro konstruktéry</h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-12">
            Kromě služeb na míru vyvíjím vlastní nástroje, které řeší nejčastější bolesti konstrukčních oddělení.
          </p>
          
          <div className="max-w-3xl mx-auto text-left rounded-[2rem] border border-white/10 bg-zinc-900/50 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px]" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Smart CAD Checker</h3>
            <p className="text-zinc-400 text-lg mb-8 max-w-xl">Micro SaaS aplikace pro automatickou kontrolu výkresové dokumentace a BOM před odesláním do výroby.</p>
            <button className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-zinc-100 font-medium hover:bg-white/10 transition-colors text-sm">
              Zapsat se na waitlist
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-emerald-950/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Připraveni zrychlit váš vývoj?
          </h2>
          <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
            Ať už potřebujete navrhnout složitý přípravek, nebo zautomatizovat rutinní procesy ve vašem týmu, jsem tu pro vás.
          </p>
          <button className="px-8 py-4 rounded-full bg-emerald-500 text-zinc-950 font-bold text-lg hover:bg-emerald-400 transition-colors shadow-[0_0_40px_rgba(16,185,129,0.3)]">
            Domluvit úvodní konzultaci
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-zinc-500 text-sm text-center bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-bold text-zinc-300 flex items-center gap-2 text-base">
            <div className="w-5 h-5 rounded-md bg-emerald-500 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-zinc-950 rounded-full" />
            </div>
            Macher<span className="text-zinc-500 font-medium">Eng</span>
          </div>
          <p>© 2026 Jan Macher. Všechna práva vyhrazena. Remote from Thailand 🌴</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
