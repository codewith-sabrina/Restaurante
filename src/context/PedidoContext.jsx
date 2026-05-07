import { createContext, useContext, useState } from 'react'

const PedidoContext = createContext()

// Hook para acessar o pedido confirmado (ex: na página de confirmação)
export function usePedido() {
  return useContext(PedidoContext)
}

export function PedidoProvider({ children }) {
  const [pedidoAtual, setPedidoAtual] = useState(null)

  // Salva o pedido após o checkout ser submetido
  function confirmarPedido(dadosPedido) {
    setPedidoAtual({
      ...dadosPedido,
      numero: Math.floor(Math.random() * 9000) + 1000, // número fictício
      horario: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    })
  }

  return (
    <PedidoContext.Provider value={{ pedidoAtual, confirmarPedido }}>
      {children}
    </PedidoContext.Provider>
  )
}
