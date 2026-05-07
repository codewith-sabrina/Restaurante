import { Link } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'

export default function PratoCard({ prato }) {
  const { adicionarItem } = useCarrinho()

  return (
    <div className="prato-card">
      <div className="prato-imagem">
        <img src={prato.imagem} alt={prato.nome} />
      </div>

      <div className="prato-info">
        <h3 className="prato-nome">{prato.nome}</h3>
        <p className="prato-descricao">{prato.descricao}</p>

        <div className="prato-meta">
          <span className="prato-tempo">⏱ {prato.tempoPreparo}</span>
          <span className="prato-porcao">👥 {prato.porcoes}</span>
        </div>
      </div>

      <div className="prato-rodape">
        <span className="prato-preco">
          R$ {prato.preco.toFixed(2).replace('.', ',')}
        </span>
        <div className="prato-acoes">
          <Link to={`/prato/${prato.id}`} className="btn btn-outline btn-pequeno">
            Detalhes
          </Link>
          <button
            className="btn btn-primary btn-pequeno"
            onClick={() => adicionarItem(prato)}
          >
            + Adicionar
          </button>
        </div>
      </div>
    </div>
  )
}
