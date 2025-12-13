// src/layouts/MainLayout.jsx
import React, { useState } from "react";
import { Box, CssBaseline, useMediaQuery } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header.jsx";
import Sidebar from "../components/layout/Sidebar.jsx";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 72;
const SIDEBAR_MOBILE_WIDTH = 56;
const HEADER_HEIGHT = 84;

export default function MainLayout() {
  const isMobile = useMediaQuery("(max-width:600px)");
  const isTablet = useMediaQuery("(max-width:900px)");

  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen((s) => !s);

  const [isCollapsed, setIsCollapsed] = useState(false);

  // ✅ SINGLE source of truth for sidebar width
  const effectiveSidebarWidth = isMobile
    ? SIDEBAR_MOBILE_WIDTH
    : isCollapsed || isTablet
    ? SIDEBAR_COLLAPSED_WIDTH
    : SIDEBAR_WIDTH;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <CssBaseline />

      {/* SIDEBAR */}
      <Sidebar
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
        isCollapsed={isCollapsed || isTablet || isMobile}
        setIsCollapsed={setIsCollapsed}
        drawerWidth={SIDEBAR_WIDTH}
        collapsedWidth={SIDEBAR_COLLAPSED_WIDTH}
      />

      {/* RIGHT CONTENT AREA */}
      <Box
        sx={{
          flexGrow: 1,
          ml: `${effectiveSidebarWidth}px`,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          transition: "margin 0.2s ease",
        }}
      >
        {/* FIXED HEADER */}
        <Header
          drawerWidth={effectiveSidebarWidth}
          handleDrawerToggle={handleDrawerToggle}
        />

        {/* 🔥 HEADER SPACER — THIS IS THE KEY */}
        <Box sx={{ height: `${HEADER_HEIGHT}px`, flexShrink: 0 }} />

        {/* PAGE CONTENT — NO HEADER LOGIC HERE */}
        <Box
          component="main"
          sx={{
            p: { xs: 2, sm: 3 },
            flexGrow: 1,
            overflowX: "hidden",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
