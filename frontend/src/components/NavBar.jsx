import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/inventory', label: 'Inventory' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/insights', label: 'Insights' }
];

function NavBar() {
  return (
    <header className="navbar">
      <Link to="/dashboard" className="brand">
        Stores<span>Pro</span>
      </Link>
      <nav>
        {links.map(link => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'active' : '')}>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="navbar-meta">
        <span className="status-dot" />
        Backend: <code>http://localhost:8080</code>
      </div>
    </header>
  );
}

export default NavBar;
