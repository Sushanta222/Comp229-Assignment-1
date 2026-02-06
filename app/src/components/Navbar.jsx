import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <nav style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        
        {/* Custom Logo */}
        <div
          style={{
            width: "40px",
            height: "40px",
            background: "black",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold",
            borderRadius: "8px",
          }}
        >
          SD
        </div>

        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}
