import estilos from './SobreMim.module.css'

export default function SobreMim() {
  return (
    <section id="sobre-mim" className={estilos.apresentacao}>
      <div className={estilos.conteudo}>
        <div className={estilos.texto}>
          <p className={estilos.disponibilidade}>DISPONÍVEL PARA OPORTUNIDADES</p>
          <h1>Olá, eu sou<br />Breno</h1>
          <p className={estilos.funcao}>Desenvolvedor <strong>Front-end</strong> em evolução.</p>
          <p className={estilos.descricao}>
            Tenho 22 anos, moro em São Paulo e gosto de transformar ideias em experiências digitais simples e úteis. Aprendo criando e estou sempre buscando novos desafios.
          </p>
          <div className={estilos.acoes}>
            <a className={estilos.botaoPrincipal} href="#projetos">Conheça meu trabalho ↓</a>
            <a className={estilos.botaoSecundario} href="mailto:breno_live2002@hotmail.com">Entre em contato</a>
          </div>
          <div className={estilos.informacoes}>
            <span>São Paulo, Brasil</span>
            <a href="mailto:breno_live2002@hotmail.com">breno_live2002@hotmail.com</a>
          </div>
        </div>
        <div className={estilos.fotoPlaceholder}>
          <img src="/imagens/foto.png" alt="Foto de perfil de Breno" />
        </div>
      </div>
    </section>
  )
}
