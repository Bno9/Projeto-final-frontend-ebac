import styles from './Contato.module.css'
import ActionLink from './ActionLink'

const contatos = [
  { nome: 'E-mail', texto: 'breno_live2002@hotmail.com', endereco: 'mailto:breno_live2002@hotmail.com' },
  { nome: 'LinkedIn', texto: 'linkedin.com/in/bno578', endereco: 'https://linkedin.com/in/bno578' },
  { nome: 'GitHub', texto: 'github.com/Bno9', endereco: 'https://github.com/Bno9' },
]

export default function Contato() {
  return (
    <section id="contato" className={styles.secao}>
      <div>
        <p className={styles.chamada}>TEM UM PROJETO EM MENTE?</p>
        <h2>Vamos criar algo<br />legal juntos.</h2>
        <p className={styles.texto}>Estou disponível para oportunidades de trabalho e projetos colaborativos.</p>
      </div>
      <div className={styles.lista}>
        {contatos.map((contato) => (
          <ActionLink key={contato.nome} href={contato.endereco} external={contato.nome !== 'E-mail'}>
            <span>{contato.nome}</span><strong>{contato.texto}</strong><b>↗</b>
          </ActionLink>
        ))}
      </div>
    </section>
  )
}
