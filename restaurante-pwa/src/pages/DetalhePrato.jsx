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
      <button className="btn btn-outline btn-pequeno" onClick={() => navigate(-1)}>
        ← Voltar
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
            <span>⏱ {prato.tempoPreparo}</span>
            <span>👥 {prato.porcoes}</span>
          </div>

          <div className="detalhe-rodape">
            <span className="prato-preco detalhe-preco">
              R$ {prato.preco.toFixed(2).replace('.', ',')}
            </span>
            <button className="btn btn-primary btn-grande" onClick={handleAdicionar}>
              🛒 Adicionar ao Carrinho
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
