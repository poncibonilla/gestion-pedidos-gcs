import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layouts/Layout"; // tu Layout
import Clientes from "../src/pages/Clientes";
import Productos from "../src/pages/Productos";
import Pedidos from "./pages/Pedidos";

export default function App() {
  return (
    <Router>
      <Routes>

        <Route element={<Layout />}>
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/pedidos" element={<Pedidos />} />
          <Route path="/" element={<h2>Bienvenido al sistema de gestión de pedidos</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}
