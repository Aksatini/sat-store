import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="logo">
          Minha Loja ✨
        </NavLink>

        <nav className="navlinks">
          <NavLink to="/" end className="navlink">
            Início
          </NavLink>
          <NavLink to="/produtos" className="navlink">
            Produtos
          </NavLink>
          <NavLink to="/sobre" className="navlink">
            Sobre
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
