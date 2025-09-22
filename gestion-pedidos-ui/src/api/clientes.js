const API_URL = "http://127.0.0.1:8000/api";

// READ - obtener todos los clientes
export async function getClientes() {
  const res = await fetch(`${API_URL}/clientes/`);
  return res.json();
}

// CREATE - agregar un cliente
export async function createCliente(cliente) {
  const res = await fetch(`${API_URL}/clientes/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente),
  });
  return res.json();
}

// UPDATE - editar un cliente
export async function updateCliente(id, cliente) {
  const res = await fetch(`${API_URL}/clientes/${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cliente),
  });
  return res.json();
}

// DELETE - eliminar un cliente
export async function deleteCliente(id) {
  const res = await fetch(`${API_URL}/clientes/${id}/`, {
    method: "DELETE",
  });
  return res.ok;
}
