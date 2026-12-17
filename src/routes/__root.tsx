import { HeadContent, Link, ScriptOnce, Scripts, createRootRoute } from '@tanstack/react-router'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { AgentBridge } from '../components/agent/AgentBridge'
import { Toaster } from '../components/ui/Toast'
import { RecentTracker } from '../components/ui/recent'
import { AgentAlternates } from '../components/ui/AgentAlternates'

import appCss from '../styles.css?url'

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Design Lookup: UI patterns compared across design systems' },
      {
        name: 'description',
        content:
          'Search a UI pattern and compare layouts from design systems and real products as wireframes, with the design rules behind them.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function NotFound() {
  return (
    <main className="page py-24">
      <h1 className="display m-0">Not here</h1>
      <p className="lede mt-4">That page doesn't exist, or it hasn't been written yet.</p>
      <Link to="/" className="btn mt-6" data-variant="primary">
        Search patterns
      </Link>
    </main>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ScriptOnce>{THEME_INIT_SCRIPT}</ScriptOnce>
        <HeadContent />
      </head>
      <body className="font-sans antialiased [overflow-wrap:anywhere]">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <Toaster />
        <AgentBridge />
        <RecentTracker />
        <AgentAlternates />
        <Scripts />
      </body>
    </html>
  )
}
