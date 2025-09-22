import React, { useEffect, useState } from "react";
import { getProductos, createProducto, updateProducto, deleteProducto } from "../api/productos";
import { DataGrid } from "@mui/x-data-grid";
import { TextField, Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [editId, setEditId] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    const data = await getProductos();
    setProductos(data);
  };

  const handleAddOrEdit = async () => {
    if (!nombre || !precio || !stock) {
      Swal.fire({
        icon: "warning",
        title: "Campos obligatorios",
        text: "Nombre, Precio y Stock son obligatorios",
        showCloseButton: true,
      });
      return;
    }

    setOpen(false); // cerrar modal antes de mostrar alert

    if (editId) {
      await updateProducto(editId, { nombre, precio, stock });
      Swal.fire("Actualizado", "El producto ha sido actualizado", "success");
    } else {
      await createProducto({ nombre, precio, stock });
      Swal.fire("Agregado", "El producto ha sido agregado", "success");
    }

    setNombre("");
    setPrecio("");
    setStock("");
    setEditId(null);
    fetchProductos();
  };

  const handleEdit = (producto) => {
    setNombre(producto.nombre);
    setPrecio(producto.precio);
    setStock(producto.stock);
    setEditId(producto.id);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "No podrás revertir esto",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      await deleteProducto(id);
      fetchProductos();
      Swal.fire("Eliminado", "El producto ha sido eliminado", "success");
    }
  };

  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    { field: "nombre", headerName: "Nombre", width: 250 },
    { field: "precio", headerName: "Precio", width: 150 },
    { field: "stock", headerName: "Stock", width: 150 },
    {
      field: "acciones",
      headerName: "Acciones",
      width: 250,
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
      <h2 style={{ textAlign: "center" }}>Productos</h2>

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
          Agregar Producto
        </Button>
      </div>

      <DataGrid rows={productos} columns={columns} pageSize={5} rowsPerPageOptions={[5]} />

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{editId ? "Editar Producto" : "Agregar Producto"}</DialogTitle>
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
            label="Precio"
            type="number"
            fullWidth
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
          />
          <TextField
            margin="dense"
            label="Stock"
            type="number"
            fullWidth
            value={stock}
            onChange={(e) => setStock(e.target.value)}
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
