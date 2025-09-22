// src/layout/Footer.jsx
import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => (
  <Box
    component="footer"
    sx={{
      position: "fixed",
      bottom: 0,
      left: 0,
      width: "100%",
      bgcolor: "primary.main",
      color: "white",
      textAlign: "center",
      p: 1,
    }}
  >
    <Typography variant="body2">
      © 2025 Gestión de Pedidos - Todos los derechos reservados
    </Typography>
  </Box>
);

export default Footer;
