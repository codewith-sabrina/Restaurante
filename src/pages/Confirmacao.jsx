import { Link } from 'react-router-dom'
import { usePedido } from '../context/PedidoContext'

export default function Confirmacao() {
  const { pedidoAtual } = usePedido()

  if (!pedidoAtual) {
    return (
      <div className="carrinho-vazio">
        <h2>Nenhum pedido encontrado</h2>
        <Link to="/" className="btn btn-primary">Voltar ao Início</Link>
      </div>
    )
  }

  const { numero, horario, itens, subtotal, endereco } = pedidoAtual

  return (
    <div className="confirmacao">
      <div className="confirmacao-check">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <h1>Pedido Confirmado!</h1>
      <p className="confirmacao-sub">
        Pedido <strong>#{numero}</strong> recebido às {horario}
      </p>

      <div className="confirmacao-card">
        <h2>Itens do Pedido</h2>
        <ul className="resumo-itens">
          {itens.map((item) => (
            <li key={item.id} className="resumo-item">
              <img src={item.imagem} alt={item.nome} className="item-thumb-mini" />
              <span className="resumo-nome">{item.nome} <span className="resumo-qtd">×{item.quantidade}</span></span>
              <span>R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
            </li>
          ))}
        </ul>
        <div className="resumo-total">
          <span>Total</span>
          <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
        </div>
      </div>

      <div className="confirmacao-card">
        <h2>Entrega</h2>
        <p>{endereco.rua}, {endereco.numero} — {endereco.bairro}, {endereco.cidade}</p>
        <p className="confirmacao-tempo">Previsão: <strong>45 minutos</strong></p>
      </div>

      <Link to="/" className="btn btn-primary btn-grande">
        Voltar ao Início
      </Link>
    </div>
  )
}
