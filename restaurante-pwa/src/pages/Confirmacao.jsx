import { Link } from 'react-router-dom'
import { usePedido } from '../context/PedidoContext'

export default function Confirmacao() {
  const { pedidoAtual } = usePedido()

  if (!pedidoAtual) {
    return (
      <div className="carrinho-vazio">
        <span className="carrinho-vazio-icone">❓</span>
        <h2>Nenhum pedido encontrado</h2>
        <Link to="/" className="btn btn-primary">Voltar ao Início</Link>
      </div>
    )
  }

  const { numero, horario, itens, subtotal, endereco } = pedidoAtual

  return (
    <div className="confirmacao">
      <div className="confirmacao-icone">✅</div>
      <h1>Pedido Confirmado!</h1>
      <p className="confirmacao-sub">
        Pedido <strong>#{numero}</strong> recebido às {horario}
      </p>

      <div className="confirmacao-card">
        <h2>Itens do Pedido</h2>
        <ul className="resumo-itens">
          {itens.map((item) => (
            <li key={item.id} className="resumo-item">
              <span><img src={item.imagem} alt={item.nome} className="item-thumb-mini" /> ×{item.quantidade}</span>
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
        <p className="confirmacao-tempo">⏱ Previsão: <strong>45 minutos</strong></p>
      </div>

      <Link to="/" className="btn btn-primary btn-grande">
        Voltar ao Início
      </Link>
    </div>
  )
}
