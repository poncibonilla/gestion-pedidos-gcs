// src/layout/Layout.jsx
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Box, CssBaseline, Toolbar } from "@mui/material";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const toggleDrawer = () => setOpenDrawer(!openDrawer);
  const toggleSidebarCollapse = () => setCollapsed(!collapsed);

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <Header
        toggleDrawer={toggleDrawer}
        toggleSidebarCollapse={toggleSidebarCollapse}
        collapsed={collapsed}
      />

      <Sidebar collapsed={collapsed} openDrawer={openDrawer} toggleDrawer={toggleDrawer} />

      <Box component="main" sx={{ flexGrow: 1, bgcolor: "background.default", p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
}
