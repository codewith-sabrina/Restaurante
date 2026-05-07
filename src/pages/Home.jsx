import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-texto">
          <h1 className="hero-titulo">Culinária Caseira</h1>
          <p className="hero-subtitulo">
            Comida de verdade, feita com carinho e ingredientes frescos.
            Do fogão da vovó direto para a sua mesa.
          </p>
          <div className="hero-botoes">
            <Link to="/cardapio" className="btn btn-primary btn-grande">Ver Cardápio</Link>
            <Link to="/cardapio" className="btn btn-outline btn-grande">Fazer Pedido</Link>
          </div>
        </div>
        <div className="hero-fotos">
          <img src="/pratos/frango.jpg" alt="Frango ao Molho Pardo" className="hero-foto hero-foto-principal" />
          <img src="/pratos/feijoada.jpg" alt="Feijoada Completa" className="hero-foto hero-foto-sec" />
          <img src="/pratos/galinhada.jpg" alt="Galinhada Caipira" className="hero-foto hero-foto-ter" />
        </div>
      </section>

      <section className="diferenciais">
        <div className="diferencial-item">
          <div className="diferencial-icone-wrap">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <h3>Ingredientes Frescos</h3>
          <p>Compramos direto de produtores locais toda semana.</p>
        </div>
        <div className="diferencial-item">
          <div className="diferencial-icone-wrap">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <h3>Feito na Hora</h3>
          <p>Cada prato é preparado após o pedido. Sem pré-cozidos.</p>
        </div>
        <div className="diferencial-item">
          <div className="diferencial-icone-wrap">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          <h3>Receitas de Família</h3>
          <p>Tradição mineira passada de geração em geração.</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Pronto para pedir?</h2>
        <p>Entregamos em até 45 minutos na sua região.</p>
        <Link to="/cardapio" className="btn btn-branco btn-grande">Montar meu pedido</Link>
      </section>
    </div>
  )
}
