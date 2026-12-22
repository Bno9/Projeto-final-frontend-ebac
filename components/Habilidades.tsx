import styles from './Habilidades.module.css'

const grupos = [
  { titulo: 'Front-end', itens: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'] },
  { titulo: 'Desenvolvimento', itens: ['Python', 'Java', 'Integração com APIs'] },
  { titulo: 'Práticas', itens: ['Interfaces responsivas', 'Componentização', 'PWA', 'Module Federation'] },
]

export default function Habilidades() {
  return (
    <section id="habilidades" className={styles.secao}>
      <h2>Habilidades</h2>
      <p className={styles.introducao}>Tecnologias e práticas que venho desenvolvendo.</p>
      <div className={styles.grupos}>
        {grupos.map((grupo) => (
          <article className={styles.grupo} key={grupo.titulo}>
            <h3>{grupo.titulo}</h3>
            <ul>{grupo.itens.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  )
}
