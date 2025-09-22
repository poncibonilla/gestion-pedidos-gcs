
export const getProductos = async () => {
  const response = await fetch("http://127.0.0.1:8000/api/productos/");
  return await response.json();
};

export const createProducto = async (producto) => {
  const response = await fetch("http://127.0.0.1:8000/api/productos/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  return await response.json();
};

export const updateProducto = async (id, producto) => {
  const response = await fetch(`http://127.0.0.1:8000/api/productos/${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  return await response.json();
};

export const deleteProducto = async (id) => {
  await fetch(`http://127.0.0.1:8000/api/productos/${id}/`, {
    method: "DELETE",
  });
};
