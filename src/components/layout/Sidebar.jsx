// src/components/layout/Sidebar.jsx
import React from "react";
import {
  Drawer,
  Box,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

export default function Sidebar({
  mobileOpen,
  handleDrawerToggle,
  isCollapsed,
  setIsCollapsed,
  drawerWidth = 240,
  collapsedWidth = 72,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  // Breakpoints
  const isMobile = useMediaQuery("(max-width:600px)");
  const isTablet = useMediaQuery("(min-width:600px) and (max-width:899px)");

  // Auto-collapse below 900px
  const autoCollapsed = isMobile || isTablet ? true : isCollapsed;

  // Width depending on collapsed/expanded state
  const effectiveWidth = autoCollapsed ? collapsedWidth : drawerWidth;

  // Menu list
  const MenuItems = [
    { label: "Dashboard", path: "/dashboard", icon: <DashboardOutlinedIcon /> },
    { label: "All Business", path: "/all-business", icon: <BusinessCenterOutlinedIcon /> },
    { label: "Packages", path: "/packages", icon: <Inventory2OutlinedIcon /> },
    { label: "Activity Logs", path: "/activity", icon: <ReceiptLongOutlinedIcon /> },
    { label: "Communicator", path: "/communicator", icon: <ChatOutlinedIcon /> },
    { label: "Notification Center", path: "/notification-center", icon: <NotificationsNoneOutlinedIcon /> },
    { label: "Settings", path: "/settings", icon: <SettingsOutlinedIcon /> },
    { label: "Reports", path: "/reports", icon: <AssessmentOutlinedIcon /> },
  ];

  // -------------------------------
  // DRAWER CONTENT
  // -------------------------------
  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        bgcolor: "#ffffff",
        borderRight: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        overflowX: "hidden",
        px: autoCollapsed ? 0.5 : 2,
        pt: 2,
      }}
    >
      {/* ----------------------------------------------------- */}
      {/* LOGO + COLLAPSE BUTTON */}
      {/* ----------------------------------------------------- */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: autoCollapsed ? "column" : "row",
          alignItems: "center",
          justifyContent: autoCollapsed ? "center" : "space-between",
          mb: 3,
          transition: "all 0.2s ease",
        }}
      >
        {/* LOGO */}
        <Box
          sx={{
            cursor: "pointer",
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
            width: autoCollapsed ? "100%" : "auto",
            mb: autoCollapsed ? 1.2 : 0,
          }}
          onClick={() => navigate("/dashboard")}
        >
          <img
            src={autoCollapsed ? "/assets/short-logo.png" : "/assets/flynet-logo.png"}
            alt="Flynet Logo"
            style={{
              height: autoCollapsed ? 40 : 36,
              maxWidth: autoCollapsed ? 40 : 160,
              objectFit: "contain",
              transition: "all 0.16s ease",
            }}
          />
        </Box>

        {/* COLLAPSE BUTTON — ONLY SHOW ON >= 900px */}
        {!isMobile && !isTablet && !autoCollapsed && (
          <IconButton onClick={() => setIsCollapsed(true)} sx={{ color: "#0C2548" }}>
            <MenuIcon />
          </IconButton>
        )}

        {/* EXPAND BUTTON — ONLY SHOW ON >= 900px */}
        {!isMobile && !isTablet && autoCollapsed && (
          <IconButton
            onClick={() => setIsCollapsed(false)}
            sx={{
              bgcolor: "#ffffff",
              border: "1px solid rgba(12,37,72,0.08)",
              width: 36,
              height: 36,
              transition: "all 0.16s ease",
            }}
          >
            <ChevronLeftIcon sx={{ transform: "rotate(180deg)" }} />
          </IconButton>
        )}
      </Box>

      <Divider />

      {/* ----------------------------------------------------- */}
      {/* MENU ITEMS */}
      {/* ----------------------------------------------------- */}
      <List sx={{ mt: 1 }}>
        {MenuItems.map((item, i) => {
          const active = location.pathname === item.path;

          // ---------------------
          // COLLAPSED SIDEBAR MODE
          // ---------------------
          if (autoCollapsed) {
            return (
              <Tooltip key={i} title={item.label} placement="right">
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    mb: 1,
                    height: 56,
                    justifyContent: "center",
                    borderRadius: "10px",
                    backgroundColor: active ? "#0C2548" : "transparent",
                    "&:hover": {
                      backgroundColor: active ? "#0C2548" : "rgba(12,37,72,0.08)",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      color: active ? "#ffffff" : "#0C2548",
                      "& svg": { fontSize: 22 },
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                </ListItemButton>
              </Tooltip>
            );
          }

          // ---------------------
          // EXPANDED SIDEBAR MODE
          // ---------------------
          return (
            <ListItemButton
              key={i}
              onClick={() => navigate(item.path)}
              sx={{
                mb: 1,
                height: 48,
                px: 2,
                borderRadius: "10px",
                backgroundColor: active ? "#0C2548" : "transparent",
                "&:hover": {
                  backgroundColor: active ? "#0C2548" : "rgba(12,37,72,0.08)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: active ? "#ffffff" : "#0C2548",
                  minWidth: "34px",
                  "& svg": { fontSize: 20 },
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: active ? 600 : 400,
                  color: active ? "#ffffff" : "#0C2548",
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ flexGrow: 1 }} />
    </Box>
  );

  // -------------------------------
  // RETURN DRAWERS
  // -------------------------------
  return (
    <>
      {/* MOBILE SIDEBAR (overlay) */}
      <Drawer
        variant="temporary"
        open={isMobile && mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            zIndex: 2000,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* ALWAYS-VISIBLE SIDEBAR (desktop + tablet + 599px range) */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: "block", // NEVER hide across breakpoints
          "& .MuiDrawer-paper": {
            width: effectiveWidth,
            transition: "width 0.2s ease",
            overflowX: "hidden",
            boxSizing: "border-box",
            zIndex: 2000,
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
