import { createContext, useContext, useState } from 'react'

const CarrinhoContext = createContext()

// Hook para usar o carrinho em qualquer componente
export function useCarrinho() {
  return useContext(CarrinhoContext)
}

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])

  function adicionarItem(prato) {
    setItens((prev) => {
      const existe = prev.find((i) => i.id === prato.id)
      if (existe) {
        return prev.map((i) =>
          i.id === prato.id ? { ...i, quantidade: i.quantidade + 1 } : i
        )
      }
      return [...prev, { ...prato, quantidade: 1 }]
    })
  }

  function removerItem(id) {
    setItens((prev) => prev.filter((i) => i.id !== id))
  }

  function alterarQuantidade(id, novaQtd) {
    if (novaQtd <= 0) { removerItem(id); return }
    setItens((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantidade: novaQtd } : i))
    )
  }

  function limparCarrinho() {
    setItens([])
  }

  const subtotal = itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0)
  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0)

  return (
    <CarrinhoContext.Provider
      value={{ itens, adicionarItem, removerItem, alterarQuantidade, limparCarrinho, subtotal, totalItens }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}
