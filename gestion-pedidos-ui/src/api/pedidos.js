// src/api/pedidos.js

export const getPedidos = async () => {
  const response = await fetch("http://127.0.0.1:8000/api/pedidos/");
  return await response.json();
};

export const createPedido = async (pedido) => {
  const response = await fetch("http://127.0.0.1:8000/api/pedidos/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedido),
  });
  return await response.json();
};

export const updatePedido = async (id, pedido) => {
  const response = await fetch(`http://127.0.0.1:8000/api/pedidos/${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pedido),
  });
  return await response.json();
};

export const deletePedido = async (id) => {
  await fetch(`http://127.0.0.1:8000/api/pedidos/${id}/`, {
    method: "DELETE",
  });
};


export const getClientes = async () => {
  const response = await fetch("http://127.0.0.1:8000/api/clientes/");
  return await response.json();
};

export const getProductos = async () => {
  const response = await fetch("http://127.0.0.1:8000/api/productos/");
  return await response.json();
};
