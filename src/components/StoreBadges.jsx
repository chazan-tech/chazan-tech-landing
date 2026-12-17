import { trackCustom } from '../lib/tracking'

// Selos das lojas, no padrão visual da Apple e do Google (fundo preto, logo e duas linhas).
// Ícones desenhados aqui, sem imagem de fora. `stores` vem de src/data/software.js.
const badgeClass =
  'inline-flex items-center gap-2.5 rounded-lg border border-white/25 bg-black px-3.5 py-2 text-white ' +
  'hover:border-white/60 transition-colors duration-200'

export default function StoreBadges({ stores, product, size = 'md' }) {
  if (!stores) return null
  const iconSize = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6'
  const nameSize = size === 'sm' ? 'text-sm' : 'text-base'
  const onClick = (store) => () => trackCustom('AppStoreClick', { content_name: product, store })

  return (
    <div className="flex flex-wrap items-center gap-3" aria-label={`Baixe o app ${product}`}>
      {stores.appStore && (
        <a href={stores.appStore} target="_blank" rel="noopener noreferrer" onClick={onClick('App Store')} className={badgeClass}>
          <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0`} fill="currentColor" aria-hidden="true">
            <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3-.79-1.55.02-2.97.9-3.77 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.65zM14.1 5.84c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.67 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.06-.52 2.69-1.27z" />
          </svg>
          <span className="flex flex-col leading-none text-left">
            <span className="text-[10px] text-white/75">Baixar na</span>
            <span className={`${nameSize} font-semibold mt-0.5`}>App Store</span>
          </span>
        </a>
      )}
      {stores.googlePlay && (
        <a href={stores.googlePlay} target="_blank" rel="noopener noreferrer" onClick={onClick('Google Play')} className={badgeClass}>
          <svg viewBox="0 0 24 24" className={`${iconSize} shrink-0`} aria-hidden="true">
            <path fill="#34A853" d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.7-9.7L3.6 2.3z" />
            <path fill="#FBBC04" d="M16.5 15.2 13.3 12l3.2-3.2 3.9 2.2c1.1.6 1.1 1.6 0 2.2l-3.9 2z" />
            <path fill="#EA4335" d="M16.5 15.2 13.3 12l-9.7 9.7c.4.4 1 .4 1.7 0l11.2-6.5z" />
            <path fill="#4285F4" d="M16.5 8.8 5.3 2.3c-.7-.4-1.3-.4-1.7 0l9.7 9.7 3.2-3.2z" />
          </svg>
          <span className="flex flex-col leading-none text-left">
            <span className="text-[10px] text-white/75">Disponível no</span>
            <span className={`${nameSize} font-semibold mt-0.5`}>Google Play</span>
          </span>
        </a>
      )}
    </div>
  )
}
