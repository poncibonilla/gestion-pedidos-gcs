import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { TextField, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem } from "@mui/material";
import Swal from "sweetalert2";
import { getPedidos, createPedido, updatePedido, deletePedido } from "../api/pedidos";
import { getProductos } from "../api/productos";
import { getClientes } from "../api/clientes";
import { Link } from "react-router-dom";

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [cliente, setCliente] = useState("");
  const [producto, setProducto] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [fecha, setFecha] = useState("");
  const [editId, setEditId] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchPedidos();
    fetchClientes();
    fetchProductos();
  }, []);

  const fetchPedidos = async () => {
    const data = await getPedidos();
    setPedidos(data);
  };

  const fetchClientes = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  const fetchProductos = async () => {
    const data = await getProductos();
    setProductos(data);
  };

  const handleAddOrEdit = async () => {
    if (!cliente || !producto || !cantidad || !fecha) {
      Swal.fire({
        icon: "warning",
        title: "Campos obligatorios",
        text: "Todos los campos son obligatorios",
      });
      return;
    }

    const pedidoData = {
      cliente: Number(cliente),
      producto: Number(producto),
      cantidad: Number(cantidad),
      fecha: fecha
    };

    try {
      if (editId) {
        await updatePedido(editId, pedidoData);
        Swal.fire("Actualizado", "El pedido ha sido actualizado", "success");
      } else {
        await createPedido(pedidoData);
        Swal.fire("Agregado", "El pedido ha sido agregado", "success");
      }
      setCliente("");
      setProducto("");
      setCantidad("");
      setFecha("");
      setEditId(null);
      setOpen(false);
      fetchPedidos();
    } catch (error) {
      Swal.fire("Error", "No se pudo guardar el pedido", "error");
    }
  };

  const handleEdit = (pedido) => {
    setCliente(pedido.cliente);
    setProducto(pedido.producto);
    setCantidad(pedido.cantidad);
    setFecha(pedido.fecha ? pedido.fecha.slice(0,10) : "");
    setEditId(pedido.id);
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
      await deletePedido(id);
      fetchPedidos();
      Swal.fire("Eliminado", "El pedido ha sido eliminado", "success");
    }
  };

  // Convertimos los IDs a nombres para mostrar en el DataGrid
  const pedidosConNombres = pedidos.map(p => {
    const clienteObj = clientes.find(c => c.id === p.cliente);
    const productoObj = productos.find(pr => pr.id === p.producto);
    return {
      ...p,
      cliente: clienteObj ? clienteObj.nombre : p.cliente,
      producto: productoObj ? productoObj.nombre : p.producto
    };
  });

  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    { field: "cliente", headerName: "Cliente", width: 200 },
    { field: "producto", headerName: "Producto", width: 200 },
    { field: "cantidad", headerName: "Cantidad", width: 150 },
    { field: "fecha", headerName: "Fecha", width: 150 },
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
       <h2 style={{ textAlign: "center" }}>Pedidos</h2>
      <div style={{ marginBottom: 16 }}>
        <Button variant="outlined" component={Link} to="/" style={{ marginRight: 8 }}>
          Volver al Menú
        </Button>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Agregar Pedido
        </Button>
      </div>

      <DataGrid rows={pedidosConNombres} columns={columns} pageSize={5} rowsPerPageOptions={[5]} />

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{editId ? "Editar Pedido" : "Agregar Pedido"}</DialogTitle>
        <DialogContent>
          <TextField
            select
            label="Cliente"
            fullWidth
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            margin="dense"
          >
            {clientes.map((c) => (
              <MenuItem key={c.id} value={c.id}>{c.nombre}</MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Producto"
            fullWidth
            value={producto}
            onChange={(e) => setProducto(e.target.value)}
            margin="dense"
          >
            {productos.map((p) => (
              <MenuItem key={p.id} value={p.id}>{p.nombre}</MenuItem>
            ))}
          </TextField>

          <TextField
            label="Cantidad"
            type="number"
            fullWidth
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            margin="dense"
          />

          <TextField
            label="Fecha"
            type="date"
            fullWidth
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            margin="dense"
            InputLabelProps={{ shrink: true }}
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
