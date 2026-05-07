import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'
import { usePedido } from '../context/PedidoContext'

export default function Checkout() {
  const navigate = useNavigate()
  const { itens, subtotal, limparCarrinho } = useCarrinho()
  const { confirmarPedido } = usePedido()

  const [form, setForm] = useState({ rua: '', numero: '', bairro: '', cidade: '', telefone: '' })
  const [erros, setErros] = useState({})

  if (itens.length === 0) {
    return (
      <div className="carrinho-vazio">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--cinza)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <h2>Carrinho vazio</h2>
        <p>Adicione itens antes de continuar.</p>
        <Link to="/cardapio" className="btn btn-primary">Ver Cardápio</Link>
      </div>
    )
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (erros[name]) setErros((prev) => ({ ...prev, [name]: '' }))
  }

  function validar() {
    const novosErros = {}
    if (!form.rua.trim()) novosErros.rua = 'Informe a rua'
    if (!form.numero.trim()) novosErros.numero = 'Informe o número'
    if (!form.bairro.trim()) novosErros.bairro = 'Informe o bairro'
    if (!form.cidade.trim()) novosErros.cidade = 'Informe a cidade'
    if (!form.telefone.trim()) novosErros.telefone = 'Informe o telefone'
    return novosErros
  }

  function handleSubmit(e) {
    e.preventDefault()
    const novosErros = validar()
    if (Object.keys(novosErros).length > 0) { setErros(novosErros); return }
    confirmarPedido({ itens, subtotal, endereco: form, contato: { telefone: form.telefone } })
    limparCarrinho()
    navigate('/confirmacao')
  }

  return (
    <div className="checkout">
      <div className="pagina-header">
        <h1>Finalizar Pedido</h1>
        <p className="pagina-subtitulo">Preencha os dados de entrega</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <fieldset className="form-grupo">
            <legend>Endereço de Entrega</legend>
            <div className="form-linha">
              <div className="form-campo">
                <label htmlFor="rua">Rua / Avenida</label>
                <input id="rua" name="rua" type="text" value={form.rua} onChange={handleChange}
                  placeholder="Ex: Rua das Flores" className={erros.rua ? 'campo-erro' : ''} />
                {erros.rua && <span className="erro-msg">{erros.rua}</span>}
              </div>
              <div className="form-campo form-campo-pequeno">
                <label htmlFor="numero">Número</label>
                <input id="numero" name="numero" type="text" value={form.numero} onChange={handleChange}
                  placeholder="123" className={erros.numero ? 'campo-erro' : ''} />
                {erros.numero && <span className="erro-msg">{erros.numero}</span>}
              </div>
            </div>
            <div className="form-linha">
              <div className="form-campo">
                <label htmlFor="bairro">Bairro</label>
                <input id="bairro" name="bairro" type="text" value={form.bairro} onChange={handleChange}
                  placeholder="Ex: Centro" className={erros.bairro ? 'campo-erro' : ''} />
                {erros.bairro && <span className="erro-msg">{erros.bairro}</span>}
              </div>
              <div className="form-campo">
                <label htmlFor="cidade">Cidade</label>
                <input id="cidade" name="cidade" type="text" value={form.cidade} onChange={handleChange}
                  placeholder="Ex: Belo Horizonte" className={erros.cidade ? 'campo-erro' : ''} />
                {erros.cidade && <span className="erro-msg">{erros.cidade}</span>}
              </div>
            </div>
          </fieldset>

          <fieldset className="form-grupo">
            <legend>Contato</legend>
            <div className="form-campo">
              <label htmlFor="telefone">Telefone / WhatsApp</label>
              <input id="telefone" name="telefone" type="tel" value={form.telefone} onChange={handleChange}
                placeholder="(91) 99999-0000" className={erros.telefone ? 'campo-erro' : ''} />
              {erros.telefone && <span className="erro-msg">{erros.telefone}</span>}
            </div>
          </fieldset>

          <button type="submit" className="btn btn-primary btn-block btn-grande">
            Confirmar Pedido
          </button>
        </form>

        <aside className="checkout-resumo">
          <h2>Resumo do Pedido</h2>
          <ul className="resumo-itens">
            {itens.map((item) => (
              <li key={item.id} className="resumo-item">
                <img src={item.imagem} alt={item.nome} className="item-thumb-mini" />
                <span className="resumo-nome">{item.nome} <span className="resumo-qtd">×{item.quantidade}</span></span>
                <span>R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
              </li>
            ))}
          </ul>
          <div className="resumo-total checkout-total">
            <span>Total</span>
            <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
