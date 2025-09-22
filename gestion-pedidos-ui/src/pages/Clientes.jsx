import React, { useEffect, useState } from "react";
import { getClientes, createCliente, updateCliente, deleteCliente } from "../api/clientes";
import { DataGrid } from "@mui/x-data-grid";
import { TextField, Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [editId, setEditId] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  const handleAddOrEdit = async () => {
    if (!nombre || !email) {
      Swal.fire({
        icon: "warning",
        title: "Campos obligatorios",
        text: "Nombre y Email son obligatorios",
      });
      return;
    }

    if (editId) {
      await updateCliente(editId, { nombre, email, telefono });
      Swal.fire("Actualizado", "El cliente ha sido actualizado", "success");
    } else {
      await createCliente({ nombre, email, telefono });
      Swal.fire("Agregado", "El cliente ha sido agregado", "success");
    }

    setNombre("");
    setEmail("");
    setTelefono("");
    setEditId(null);
    setOpen(false);
    fetchClientes();
  };

  const handleEdit = (cliente) => {
    setNombre(cliente.nombre);
    setEmail(cliente.email);
    setTelefono(cliente.telefono);
    setEditId(cliente.id);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    await deleteCliente(id);
    fetchClientes();
  };

  const columns = [
    { field: "id", headerName: "ID", width: 50 },
    { field: "nombre", headerName: "Nombre", width: 250 },
    { field: "email", headerName: "Email", width: 350 },
    { field: "telefono", headerName: "Teléfono", width: 100 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 200,
      renderCell: (params) => (
        <>
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={() => handleEdit(params.row)}
            style={{ marginRight: 8 }}
          >
            Editar
          </Button>
          <Button
            variant="contained"
            color="error"
            size="small"
            onClick={() => handleDelete(params.row.id)}
          >
            Eliminar
          </Button>
        </>
      ),
    },
  ];

  return (
    <div style={{ height: 500, width: "100%" }}>
      <h2 style={{ textAlign: "center" }}>Clientes</h2>

      <div style={{ marginBottom: 16 }}>
        <Button
          variant="outlined"
          component={Link}
          to="/"
          style={{ marginRight: 8 }}
        >
          Volver al Menú
        </Button>
        <Button
          variant="contained"
          onClick={() => setOpen(true)}
        >
          Agregar Cliente
        </Button>
      </div>

      <DataGrid rows={clientes} columns={columns} pageSize={5} rowsPerPageOptions={[5]} />

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{editId ? "Editar Cliente" : "Agregar Cliente"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nombre"
            type="text"
            fullWidth
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <TextField
            margin="dense"
            label="Email"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="dense"
            label="Teléfono"
            type="text"
            fullWidth
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancelar</Button>
          <Button onClick={handleAddOrEdit}>{editId ? "Guardar" : "Agregar"}</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
