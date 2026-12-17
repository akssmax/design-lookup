import { Link } from '@tanstack/react-router'

export default function Footer() {
  return (
    <footer className="site-footer mt-24 border-t border-line">
      <div className="page flex flex-col gap-6 py-10 text-sm text-ink-2 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="m-0 font-semibold text-ink">Design Lookup</p>
          <p className="m-0 mt-1">
            UI patterns compared across design systems and real products, drawn as wireframes and written in our own words.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-x-8 p-0 sm:grid-cols-3">
          <li><Link to="/patterns" className="nav-link -ml-2.5">Patterns</Link></li>
          <li><Link to="/glossary" className="nav-link -ml-2.5">Glossary</Link></li>
          <li><Link to="/rules" className="nav-link -ml-2.5">Rules</Link></li>
          <li><Link to="/blueprints" className="nav-link -ml-2.5">Blueprints</Link></li>
          <li><Link to="/sources" className="nav-link -ml-2.5">Sources</Link></li>
          <li><Link to="/agents" className="nav-link -ml-2.5">For agents</Link></li>
          <li><Link to="/credits" className="nav-link -ml-2.5">Credits</Link></li>
        </ul>
      </div>
    </footer>
  )
}
