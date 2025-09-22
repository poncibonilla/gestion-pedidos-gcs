// src/layout/Header.jsx
import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

const Header = ({ toggleDrawer, toggleSidebarCollapse, collapsed }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [anchorEl, setAnchorEl] = React.useState(null);
  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: "100%",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor: "primary.main",
        color: "#fff",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* IZQUIERDA */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Logo */}
          <Box component="a" href="/" sx={{ display: "flex", alignItems: "center" }}>
            <img src="/logo-light.png" alt="Logo" style={{ height: 30, display: collapsed ? "none" : "block" }} />
            <img src="/logo-sm.png" alt="Logo" style={{ height: 30, display: collapsed ? "block" : "none" }} />
          </Box>

          {/* Botón hamburguesa móvil */}
          {isMobile && (
            <IconButton onClick={toggleDrawer} sx={{ color: "#fff" }}>
              <MenuIcon />
            </IconButton>
          )}

          {/* Botón colapsar sidebar en desktop */}
          {!isMobile && (
            <IconButton onClick={toggleSidebarCollapse} sx={{ color: "#fff" }}>
              {collapsed ? <MenuOpenIcon /> : <MenuIcon />}
            </IconButton>
          )}
        </Box>

        {/* DERECHA */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Tooltip title="Modo Oscuro">
            <IconButton sx={{ color: "#fff" }}>
              <Brightness4Icon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Pantalla Completa">
            <IconButton
              sx={{ color: "#fff" }}
              onClick={() => {
                if (!document.fullscreenElement) {
                  document.documentElement.requestFullscreen();
                } else {
                  document.exitFullscreen();
                }
              }}
            >
              <FullscreenIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Cuenta">
            <IconButton onClick={handleMenuOpen} sx={{ color: "#fff" }}>
              <Avatar alt="Usuario" src="/avatar-1.jpg" />
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem disabled>Hola, {usuario?.nombre || "Usuario"}</MenuItem>

            <MenuItem
              onClick={() => {
                handleMenuClose();
                navigate("/perfil");
              }}
            >
              <AccountCircleIcon fontSize="small" sx={{ mr: 1 }} />
              Mi Perfil
            </MenuItem>

            <MenuItem onClick={handleLogout}>
              <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
              Cerrar sesión
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
