import { Link } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'

export default function Carrinho() {
  const { itens, removerItem, alterarQuantidade, subtotal } = useCarrinho()

  if (itens.length === 0) {
    return (
      <div className="carrinho-vazio">
        <span className="carrinho-vazio-icone">🛒</span>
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
              <img src={item.imagem} alt={item.nome} className="item-thumb"/>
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
              <button className="btn-remover" onClick={() => removerItem(item.id)}>✕</button>
            </li>
          ))}
        </ul>

        <div className="carrinho-resumo">
          <div className="resumo-total">
            <span>Total</span>
            <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block btn-grande">
            Finalizar Pedido →
          </Link>
          <Link to="/cardapio" className="btn btn-outline btn-block">
            + Adicionar mais itens
          </Link>
        </div>
      </div>
    </div>
  )
}
