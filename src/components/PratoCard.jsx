import { Link } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'

export default function PratoCard({ prato }) {
  const { adicionarItem } = useCarrinho()

  return (
    <div className="prato-card">
      <Link to={`/prato/${prato.id}`} className="prato-imagem">
        <img src={prato.imagem} alt={prato.nome} />
        <span className="prato-categoria-tag">{prato.categoria}</span>
      </Link>

      <div className="prato-info">
        <h3 className="prato-nome">{prato.nome}</h3>
        <p className="prato-descricao">{prato.descricao}</p>

        <div className="prato-meta">
          <span className="prato-meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {prato.tempoPreparo}
          </span>
          <span className="prato-meta-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            </svg>
            {prato.porcoes}
          </span>
        </div>
      </div>

      <div className="prato-rodape">
        <span className="prato-preco">
          R$ {prato.preco.toFixed(2).replace('.', ',')}
        </span>
        <button
          className="btn btn-primary btn-pequeno"
          onClick={() => adicionarItem(prato)}
        >
          Adicionar
        </button>
      </div>
    </div>
  )
}
