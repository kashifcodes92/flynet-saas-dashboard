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

  const isDesktop = useMediaQuery("(min-width:900px)");

  // ✅ Desktop can collapse, mobile always expanded
  const effectiveCollapsed = isDesktop ? isCollapsed : false;
  const effectiveWidth = effectiveCollapsed ? collapsedWidth : drawerWidth;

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
        bgcolor: "#fff",
        borderRight: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
        px: effectiveCollapsed ? 0.5 : 2,
        pt: isDesktop ? 2 : "74px",
      }}
    >
      {/* LOGO + COLLAPSE (DESKTOP ONLY) */}
      {isDesktop && (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: effectiveCollapsed ? "center" : "space-between",
            mb: 3,
          }}
        >
          <Box
            sx={{ cursor: "pointer" }}
            onClick={() => navigate("/dashboard")}
          >
            <img
              src={
                effectiveCollapsed
                  ? "/assets/short-logo.png"
                  : "/assets/flynet-logo.png"
              }
              alt="Flynet Logo"
              style={{
                height: 36,
                maxWidth: effectiveCollapsed ? 40 : 160,
              }}
            />
          </Box>

          {!effectiveCollapsed ? (
            <IconButton onClick={() => setIsCollapsed(true)}>
              <MenuIcon />
            </IconButton>
          ) : (
            <IconButton onClick={() => setIsCollapsed(false)}>
              <ChevronLeftIcon sx={{ transform: "rotate(180deg)" }} />
            </IconButton>
          )}
        </Box>
      )}

      <Divider />

      {/* MENU — ALWAYS RENDER */}
      <List sx={{ mt: 1 }}>
        {MenuItems.map((item, i) => {
          const active = location.pathname === item.path;

          // COLLAPSED (DESKTOP ONLY)
          if (effectiveCollapsed) {
            return (
              <Tooltip key={i} title={item.label} placement="right">
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    mb: 1,
                    height: 56,
                    justifyContent: "center",
                    borderRadius: "10px",
                    bgcolor: active ? "#0C2548" : "transparent",
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      color: active ? "#fff" : "#0C2548",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                </ListItemButton>
              </Tooltip>
            );
          }

          // EXPANDED (DESKTOP + MOBILE)
          return (
            <ListItemButton
              key={i}
              onClick={() => {
                navigate(item.path);
                if (!isDesktop) handleDrawerToggle(); // ✅ auto close on mobile
              }}
              sx={{
                mb: 1,
                height: 48,
                px: 2,
                borderRadius: "10px",
                bgcolor: active ? "#0C2548" : "transparent",
              }}
            >
              <ListItemIcon
                sx={{
                  color: active ? "#fff" : "#0C2548",
                  minWidth: 34,
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: active ? 600 : 400,
                  color: active ? "#fff" : "#0C2548",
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
      {/* MOBILE / TABLET */}
      {!isDesktop && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              zIndex: 2000,
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* DESKTOP */}
      {isDesktop && (
        <Drawer
          variant="permanent"
          open
          sx={{
            "& .MuiDrawer-paper": {
              width: effectiveWidth,
              transition: "width 0.2s ease",
              overflowX: "hidden",
              zIndex: 2000,
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}
    </>
  );
}
