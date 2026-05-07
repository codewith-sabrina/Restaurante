import { pratos } from '../data/pratos'
import PratoCard from '../components/PratoCard'

export default function Cardapio() {
  const pratosPrincipais = pratos.filter((p) => p.categoria === 'Prato Principal')
  const sobremesas = pratos.filter((p) => p.categoria === 'Sobremesa')

  return (
    <div className="cardapio">
      <div className="pagina-header">
        <h1>Cardápio</h1>
        <p className="pagina-subtitulo">Escolha seus pratos favoritos e adicione ao carrinho</p>
      </div>

      <section className="cardapio-secao">
        <h2 className="secao-titulo">🍽️ Pratos Principais</h2>
        <div className="pratos-grid">
          {pratosPrincipais.map((prato) => (
            <PratoCard key={prato.id} prato={prato} />
          ))}
        </div>
      </section>

      <section className="cardapio-secao">
        <h2 className="secao-titulo">🍮 Sobremesas</h2>
        <div className="pratos-grid">
          {sobremesas.map((prato) => (
            <PratoCard key={prato.id} prato={prato} />
          ))}
        </div>
      </section>
    </div>
  )
}
