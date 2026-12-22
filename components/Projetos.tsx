import styles from './Projetos.module.css'
import ActionLink from './ActionLink'

const projetos = [
  {
    titulo: 'Micro frontend de cardápio',
    descricao: 'Aplicação de cardápio desenvolvida com React e organizada em micro frontends integrados com Module Federation.',
    link: 'https://github.com/Bno9/micro-frontend-restaurante',
    tecnologias: ['React', 'Module Federation'],
    tipo: 'cardapio',
    imagem: '../public/imagens/microfrontend.png'
  },
  {
    titulo: 'PWA',
    descricao: 'Aplicação React configurada como PWA, instalável em dispositivos e otimizada com métricas do Lighthouse.',
    link: 'https://github.com/Bno9/PWA-EBAC',
    tecnologias: ['React', 'PWA/Manifest.json', 'Lighthouse'],
    tipo: 'pwa',
    imagem: '../public/imagens/pwa.png'
  },
  {
    titulo: 'Blog Next.js',
    descricao: 'Blog desenvolvido com Next.js e App Router para organizar páginas e rotas da aplicação.',
    link: 'https://github.com/Bno9/blog-next.js',
    tecnologias: ['Next.js', 'React', 'App Router', 'Typescript'],
    tipo: 'blog',
    imagem: '../public/imagens/blog-nextjs.png'
  },
]

export default function Projetos() {
  return (
    <section id="projetos" className={styles.secao}>
      <h2>Projetos</h2>
      <p className={styles.introducao}>Alguns projetos desenvolvidos durante meus estudos.</p>
      <div className={styles.lista}>
        {projetos.map((projeto) => (
          <article key={projeto.titulo} className={styles.cartao}>
            <ActionLink
              className={`${styles.imagem} ${styles[projeto.tipo]}`}
              href={projeto.link}
              external
              aria-label={`Abrir repositório GitHub: ${projeto.titulo}`}
            >
              <img src={projeto.imagem} alt={`Captura de tela do projeto ${projeto.titulo}`} />
            </ActionLink>
            <div className={styles.conteudo}>
              <h3>{projeto.titulo}</h3>
              <p>{projeto.descricao}</p>
              <ul className={styles.tecnologias}>
                {projeto.tecnologias.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}
              </ul>
              <ActionLink href={projeto.link} external>Ver repositório ↗</ActionLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
