import NavBar from './NavBar.jsx';

function Layout({ children }) {
  return (
    <div className="app-layout">
      <NavBar />
      <main>{children}</main>
    </div>
  );
}

export default Layout;
