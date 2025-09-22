// src/layout/Sidebar.jsx
import React from "react";
import { Drawer, Box, List, ListItem, ListItemIcon, ListItemText, Toolbar } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link } from "react-router-dom";

const Sidebar = ({ collapsed, openDrawer, toggleDrawer }) => {
  const drawerWidth = 240;

  const drawerContent = (
    <Box sx={{ width: collapsed ? 70 : drawerWidth, transition: "width 0.3s" }}>
      <Toolbar />
      <List>
        <ListItem button component={Link} to="/">
          <ListItemIcon><HomeIcon /></ListItemIcon>
          {!collapsed && <ListItemText primary="Inicio" />}
        </ListItem>

        <ListItem button component={Link} to="/clientes">
          <ListItemIcon><PeopleIcon /></ListItemIcon>
          {!collapsed && <ListItemText primary="Clientes" />}
        </ListItem>

        <ListItem button component={Link} to="/productos">
          <ListItemIcon><InventoryIcon /></ListItemIcon>
          {!collapsed && <ListItemText primary="Productos" />}
        </ListItem>

        <ListItem button component={Link} to="/pedidos">
          <ListItemIcon><ShoppingCartIcon /></ListItemIcon>
          {!collapsed && <ListItemText primary="Pedidos" />}
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: collapsed ? 70 : drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: collapsed ? 70 : drawerWidth,
            boxSizing: "border-box",
            transition: "width 0.3s",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Sidebar */}
      <Drawer
        anchor="left"
        open={openDrawer}
        onClose={toggleDrawer}
        variant="temporary"
        ModalProps={{ keepMounted: true }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
