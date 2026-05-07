import { Routes, Route, Outlet } from 'react-router-dom'
import { CarrinhoProvider } from './context/CarrinhoContext'
import { PedidoProvider } from './context/PedidoContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cardapio from './pages/Cardapio'
import DetalhePrato from './pages/DetalhePrato'
import Carrinho from './pages/Carrinho'
import Checkout from './pages/Checkout'
import Confirmacao from './pages/Confirmacao'
import './App.css'

// Layout compartilhado: Navbar + conteúdo da página + Footer
function Layout() {
  return (
    <>
      <Navbar />
      <main className="conteudo-principal">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <CarrinhoProvider>
      <PedidoProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="cardapio" element={<Cardapio />} />
            <Route path="prato/:id" element={<DetalhePrato />} />
            <Route path="carrinho" element={<Carrinho />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="confirmacao" element={<Confirmacao />} />
          </Route>
        </Routes>
      </PedidoProvider>
    </CarrinhoProvider>
  )
}
