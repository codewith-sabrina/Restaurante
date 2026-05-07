import { NavLink } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'

export default function Navbar() {
  const { totalItens } = useCarrinho()

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <svg className="navbar-logo-icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="16" fill="rgba(255,255,255,0.15)"/>
          <path d="M8 20c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M16 12V8M12 9l1.5 2.5M20 9l-1.5 2.5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M6 20h20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          Carrinho
          {totalItens > 0 && <span className="carrinho-badge">{totalItens}</span>}
        </NavLink>
      </nav>
    </header>
  )
}
