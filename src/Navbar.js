import React, { useState } from "react"
import { Link } from "react-router-dom"

function Navbar() {
  const [hovered, setHovered] = useState(null);

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>Portfolio</div>

      <ul style={styles.menu}>
        {["Home", "About", "Skills", "Project", "Contact"].map((item) => (
          <li key={item}>
            <Link
              to={`/${item}`}
              style={{
                ...styles.link,
                backgroundColor: hovered === item ? "red" : "transparent",
              }}
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#444",
    padding: "12px 30px",
    borderRadius: "10px",
  },
  logo: {
    color: "white",
    fontSize: "20px",
    fontWeight: "bold",
  },
  menu: {
    display: "flex",
    listStyle: "none",
    gap: "25px",
    margin: 0,
    padding: 0,
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    padding: "6px 12px",
    borderRadius: "5px",
    transition: "background-color 0.3s ease",
  },
};

export default Navbar



