// pages/Dashboard.jsx
import { Outlet, Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div>
     
      <nav>
        <Link to="perfil">👤 Perfil</Link>
        <Link to="configuracoes">⚙️ Configurações</Link>
      </nav>
      <Outlet /> {/* Aqui as rotas filhas são renderizadas */}
    </div>
  );
}