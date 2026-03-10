import { Target, FileText, Eye, Zap } from 'lucide-react';
import ResumeUploader from '@/components/ResumeUploader';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center pt-32 pb-24 px-6 w-full max-w-[1000px] mx-auto selection:bg-primary/30">

      {/* Refined Hero Section */}
      <section className="text-center space-y-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="inline-flex items-center justify-center gap-2 border border-border/50 bg-card/80 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-foreground/90">Análisis con IA Gratuito</span>
          <span className="w-1 h-1 rounded-full bg-primary inline-block ml-1"></span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-glow text-balance leading-[1.05]">
          Supera los filtros ATS. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-white">
            Multiplica tus entrevistas.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-[650px] mx-auto mt-8 text-balance leading-relaxed">
          CVision audita tu currículum como lo haría un reclutador. Detectamos errores, sugerimos métricas de alto impacto y blindamos tu CV contra los robots de contratación.
        </p>
      </section>

      {/* Primary Action (Upload Dropzone) */}
      <section className="w-full max-w-[700px] mt-20 z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
        <ResumeUploader />
      </section>

      {/* Bento Grid Features */}
      <section className="grid md:grid-cols-3 gap-4 w-full mt-32 text-left">
        <div className="col-span-1 md:col-span-3 pb-8 text-center">
          <h2 className="text-sm text-muted-foreground font-semibold uppercase tracking-[0.2em]">Todo lo que necesitas para destacar</h2>
        </div>

        {[
          {
            icon: <Target className="w-5 h-5 text-primary" />,
            title: "Simulador ATS",
            desc: "Comprobamos que tu archivo sea legible por Workday, Taleo y otros sistemas clave."
          },
          {
            icon: <FileText className="w-5 h-5 text-primary" />,
            title: "Refactor de Logros",
            desc: "Convertimos responsabilidades tibias en viñetas de impacto con resultados medibles."
          },
          {
            icon: <Eye className="w-5 h-5 text-primary" />,
            title: "Revisión Crítica",
            desc: "Identificamos palabras clave faltantes y errores de formato antes de que apliques."
          }
        ].map((feature, i) => (
          <div key={i} className="premium-card p-8 flex flex-col items-start gap-4 hover:border-primary/30 transition-colors">
            <div className="p-2.5 rounded-xl bg-primary/10 text-foreground">
              {feature.icon}
            </div>
            <div>
              <h4 className="text-lg font-semibold tracking-tight mb-2">{feature.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
