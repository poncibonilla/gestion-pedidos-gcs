import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Menú Principal</h1>
      <div style={{ marginTop: "20px" }}>
        <Link to="/clientes">Clientes</Link>
        <br />
        <Link to="/productos">Productos</Link>
         <br />
        <Link to="/pedidos">Pedidos</Link>
      </div>
    </div>
  );
}
