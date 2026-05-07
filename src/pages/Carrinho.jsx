import { Link } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'

export default function Carrinho() {
  const { itens, removerItem, alterarQuantidade, subtotal } = useCarrinho()

  if (itens.length === 0) {
    return (
      <div className="carrinho-vazio">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--cinza)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <h2>Seu carrinho está vazio</h2>
        <p>Explore nosso cardápio e adicione itens.</p>
        <Link to="/cardapio" className="btn btn-primary">Ver Cardápio</Link>
      </div>
    )
  }

  return (
    <div className="carrinho">
      <div className="pagina-header">
        <h1>Carrinho</h1>
        <p className="pagina-subtitulo">{itens.length} {itens.length === 1 ? 'item' : 'itens'} no carrinho</p>
      </div>

      <div className="carrinho-layout">
        <ul className="carrinho-lista">
          {itens.map((item) => (
            <li key={item.id} className="carrinho-item">
              <img src={item.imagem} alt={item.nome} className="item-thumb" />
              <div className="item-detalhes">
                <strong>{item.nome}</strong>
                <span>R$ {item.preco.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="item-quantidade">
                <button onClick={() => alterarQuantidade(item.id, item.quantidade - 1)}>−</button>
                <span>{item.quantidade}</span>
                <button onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}>+</button>
              </div>
              <span className="item-subtotal">
                R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
              </span>
              <button className="btn-remover" onClick={() => removerItem(item.id)} aria-label="Remover item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </li>
          ))}
        </ul>

        <div className="carrinho-resumo">
          <div className="resumo-total">
            <span>Total</span>
            <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block btn-grande">
            Finalizar Pedido
          </Link>
          <Link to="/cardapio" className="btn btn-outline btn-block">
            Adicionar mais itens
          </Link>
        </div>
      </div>
    </div>
  )
}
