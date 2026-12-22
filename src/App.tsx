import estilos from './App.module.css'
import SobreMim from '../components/SobreMim'
import Projetos from '../components/Projetos'
import Habilidades from '../components/Habilidades'
import Contato from '../components/Contato'
import useActiveSection from './useActiveSection'

const links = [
  { id: 'sobre-mim', texto: 'Sobre' },
  { id: 'projetos', texto: 'Projetos' },
  { id: 'habilidades', texto: 'Habilidades' },
  { id: 'contato', texto: 'Contato' },
]
const sectionIds = links.map((link) => link.id)
const currentYear = new Date().getFullYear()

export default function App() {
  const activeSection = useActiveSection(sectionIds)

  return (
    <div className={estilos.site}>
      <header className={estilos.header}>
        <a className={estilos.marca} href="#sobre-mim" aria-label="Breno, início">b<span>.</span></a>
        <nav className={estilos.navegacao} aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} aria-current={activeSection === link.id ? 'location' : undefined}>
              {link.texto}
            </a>
          ))}
        </nav>
        <a className={estilos.botaoContato} href="#contato">Vamos conversar ↗</a>
      </header>
      <main>
        <SobreMim />
        <Projetos />
        <Habilidades />
        <Contato />
      </main>
      <footer className={estilos.rodape}>
        <span>© {currentYear} Breno</span>
        <a href="#sobre-mim">Voltar ao topo ↑</a>
      </footer>
    </div>
  )
}
