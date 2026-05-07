import { useParams, useNavigate } from 'react-router-dom'
import { pratos } from '../data/pratos'
import { useCarrinho } from '../context/CarrinhoContext'

export default function DetalhePrato() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { adicionarItem } = useCarrinho()

  const prato = pratos.find((p) => p.id === Number(id))

  if (!prato) {
    return (
      <div className="pagina-header">
        <h1>Prato não encontrado</h1>
        <button className="btn btn-outline" onClick={() => navigate('/cardapio')}>
          Voltar ao Cardápio
        </button>
      </div>
    )
  }

  function handleAdicionar() {
    adicionarItem(prato)
    navigate('/carrinho')
  }

  return (
    <div className="detalhe-prato">
      <button className="btn-voltar" onClick={() => navigate(-1)}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Voltar
      </button>

      <div className="detalhe-hero">
        <div className="detalhe-imagem">
          <img src={prato.imagem} alt={prato.nome} />
        </div>
        <div className="detalhe-info">
          <span className="detalhe-categoria">{prato.categoria}</span>
          <h1>{prato.nome}</h1>
          <p className="detalhe-descricao-completa">{prato.descricaoCompleta}</p>

          <div className="detalhe-meta">
            <div className="detalhe-meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>{prato.tempoPreparo}</span>
            </div>
            <div className="detalhe-meta-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <span>{prato.porcoes}</span>
            </div>
          </div>

          <div className="detalhe-rodape">
            <span className="prato-preco detalhe-preco">
              R$ {prato.preco.toFixed(2).replace('.', ',')}
            </span>
            <button className="btn btn-primary btn-grande" onClick={handleAdicionar}>
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>

      <div className="detalhe-ingredientes">
        <h2>Ingredientes</h2>
        <ul>
          {prato.ingredientes.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
