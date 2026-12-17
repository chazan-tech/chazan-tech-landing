// "Projetos no ar": números simples sobre o que está em produção. Sem nome de cliente.
// Regras:
// - Cada número precisa de fonte (anotada ao lado). Número sem fonte fica `value: null` e não aparece.
// - A seção some se nenhum número estiver preenchido.
// - Depoimento só com autorização por escrito do cliente; enquanto não houver, TESTIMONIAL = null.
const STATS = [
  // Fonte: lista de projetos do site (CondFin, Gestão Financeira, Banco de Talentos, Sempre Criança).
  { value: '4', label: 'sistemas em produção', detail: 'softwares próprios e projetos sob medida' },
  // Fonte: a confirmar. Ex.: '1 ano' (tempo no ar do sistema mais antigo).
  { value: null, label: 'no ar, o mais antigo', detail: 'rodando todos os dias, com suporte' },
  // Fonte: Banco de Talentos, levantamento de 09/12/2026 (547 pessoas no cadastro).
  { value: '540+', label: 'pessoas cadastradas pelo WhatsApp', detail: 'em um único cliente, sem ficha de papel' },
  // Fonte: página do Sempre Criança (cerca de 500 cartinhas por campanha).
  { value: '500', label: 'cartinhas de Natal por campanha', detail: 'apadrinhadas online, sem planilha' },
]

// Ex.: { quote: '...', author: 'Nome Sobrenome', role: 'Cargo, tipo de empresa' }
const TESTIMONIAL = null

export default function LiveProjects() {
  const stats = STATS.filter((s) => s.value)
  if (stats.length === 0) return null

  return (
    <section id="no-ar" className="relative py-14 md:py-16 bg-deep-darker overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-30" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2.5 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-electric animate-pulse-slow" aria-hidden="true" />
          <span className="text-electric font-semibold text-sm tracking-widest uppercase">Projetos no ar</span>
        </div>

        <div className={`grid grid-cols-2 gap-x-6 gap-y-8 ${stats.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {stats.map((s) => (
            <div key={s.label} className="border-l border-electric/30 pl-4 md:pl-5">
              <p className="text-white text-3xl md:text-4xl font-bold tracking-tight leading-none">{s.value}</p>
              <p className="text-white/80 text-sm font-medium mt-2 leading-snug">{s.label}</p>
              <p className="text-white/40 text-xs mt-1 leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>

        {TESTIMONIAL && (
          <figure className="mt-10 pt-8 border-t border-white/10 max-w-3xl">
            <blockquote className="text-white/80 text-lg leading-relaxed">“{TESTIMONIAL.quote}”</blockquote>
            <figcaption className="text-white/45 text-sm mt-3">
              <span className="text-white/70 font-medium">{TESTIMONIAL.author}</span> · {TESTIMONIAL.role}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}
