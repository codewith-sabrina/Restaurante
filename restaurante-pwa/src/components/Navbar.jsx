import { NavLink } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'

export default function Navbar() {
  const { totalItens } = useCarrinho()

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">🍲</span>
        <span className="navbar-titulo">Culinária Caseira</span>
      </div>

      <nav className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Início
        </NavLink>
        <NavLink to="/cardapio" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Cardápio
        </NavLink>
        <NavLink to="/carrinho" className={({ isActive }) => isActive ? 'nav-link carrinho-link active' : 'nav-link carrinho-link'}>
          🛒 Carrinho
          {totalItens > 0 && <span className="carrinho-badge">{totalItens}</span>}
        </NavLink>
      </nav>
    </header>
  )
}
