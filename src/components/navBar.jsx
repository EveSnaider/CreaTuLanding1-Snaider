import CartWidget from "./CartWidget.jsx";

const navStyles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#88C273",
    padding: "10px 20px",
    color: "white",
  },
  logo: { fontSize: "1.5rem", fontWeight: "bold" },
  links: { listStyle: "none", display: "flex", gap: "15px" },
  link: { color: "white", textDecoration: "none" },
};

function NavBar() {
  return (
    <nav style={navStyles.nav}>
      <div style={navStyles.logo}>Nutriéndote</div>
      <ul style={navStyles.links}>
        <li>
          <a href="#" style={navStyles.link}>
            Inicio
          </a>
        </li>
        <li>
          <a href="#" style={navStyles.link}>
            Productos
          </a>
        </li>
        <li>
          <a href="#" style={navStyles.link}>
            Contacto
          </a>
        </li>
      </ul>
      <CartWidget />
    </nav>
  );
}

export default NavBar;
