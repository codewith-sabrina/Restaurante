import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-emoji">🍲</div>
        <h1 className="hero-titulo">Culinária Caseira</h1>
        <p className="hero-subtitulo">
          Comida de verdade, feita com carinho e ingredientes frescos.
          <br />
          Do fogão da vovó direto para a sua mesa.
        </p>
        <Link to="/cardapio" className="btn btn-primary btn-grande">
          Ver Cardápio
        </Link>
      </section>

      <section className="diferenciais">
        <div className="diferencial-item">
          <span className="diferencial-icone">🌿</span>
          <h3>Ingredientes Frescos</h3>
          <p>Compramos direto de produtores locais toda semana.</p>
        </div>
        <div className="diferencial-item">
          <span className="diferencial-icone">🔥</span>
          <h3>Feito na Hora</h3>
          <p>Cada prato é preparado após o pedido. Sem pré-cozidos.</p>
        </div>
        <div className="diferencial-item">
          <span className="diferencial-icone">🏠</span>
          <h3>Receitas de Família</h3>
          <p>Tradição mineira passada de geração em geração.</p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Pronto para pedir?</h2>
        <p>Entregamos em até 45 minutos na sua região.</p>
        <Link to="/cardapio" className="btn btn-outline">
          Montar meu pedido
        </Link>
      </section>
    </div>
  )
}
