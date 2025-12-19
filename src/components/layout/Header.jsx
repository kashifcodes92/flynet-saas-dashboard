// src/components/layout/Header.jsx
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Typography,
  Select,
  FormControl,
  Stack,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircle from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const Header = ({ drawerWidth, handleDrawerToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();

  // <900px = mobile/tablet
  const isDesktop = useMediaQuery("(min-width:900px)");
  const isMobile = useMediaQuery("(max-width:600px)");

  const languages = [
    { code: "en-US", name: "EN-US", image: "/assets/flags/us.png" },
    { code: "es", name: "ES", image: "/assets/flags/es.png" },
    { code: "pt-BR", name: "PT-BR", image: "/assets/flags/br.png" },
  ];

  const [language, setLanguage] = useState("en-US");
  const [profileAnchor, setProfileAnchor] = useState(null);

  const handleProfileMenuOpen = (e) => setProfileAnchor(e.currentTarget);
  const handleProfileMenuClose = () => setProfileAnchor(null);

  const openProfilePage = () => {
    handleProfileMenuClose();
    navigate("/profile");
  };

  const handleLogoutClick = () => {
    handleProfileMenuClose();
    logout();
  };

  const Flag = ({ src, alt }) => (
    <img
      src={src}
      alt={alt}
      style={{ width: 22, height: 14, objectFit: "cover" }}
      onError={(e) => (e.currentTarget.style.display = "none")}
    />
  );

  const renderProfileMenu = (
    <Menu
      anchorEl={profileAnchor}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      open={Boolean(profileAnchor)}
      onClose={handleProfileMenuClose}
      PaperProps={{
        elevation: 4,
        sx: { borderRadius: 2, mt: 1, minWidth: 220 },
      }}
    >
      <Box sx={{ px: 2, py: 1 }}>
        <Typography variant="body2" color="text.secondary">
          Signed in as
        </Typography>
        <Typography variant="body1" fontWeight="bold">
          {user?.name || "Super Admin"}
        </Typography>
      </Box>

      <Divider />

      <MenuItem onClick={openProfilePage}>
        <PersonIcon fontSize="small" sx={{ mr: 1 }} />
        Profile
      </MenuItem>

      <MenuItem onClick={handleLogoutClick}>
        <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
        Sign Out
      </MenuItem>
    </Menu>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          zIndex: (t) => t.zIndex.drawer + 2,
          backgroundColor: "transparent",
          backdropFilter: "blur(4px)",
        }}
      >
        <Toolbar
          sx={{
            minHeight: 74,
            pr: 3,
            pl: 2,
            // Offset ONLY on desktop
            ml: isDesktop ? `${drawerWidth}px` : 0,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {/* LEFT SIDE — HAMBURGER (<900px ONLY) */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            {!isDesktop && (
              <IconButton
                onClick={handleDrawerToggle}
                sx={{ color: "#0C2548" }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>

          {/* RIGHT SIDE */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            {/* 🌍 Language Selector */}
            <FormControl size="small">
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                IconComponent={ArrowDropDownIcon}
                sx={{
                  background: "white",
                  borderRadius: 2,
                  px: 1,
                  py: 0.25,
                  minWidth: isMobile ? 48 : 120,
                  "& .MuiSelect-select": {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: isMobile ? "center" : "flex-start",
                    gap: isMobile ? 0 : 1,
                  },
                }}
                renderValue={(value) => {
                  const lang = languages.find((l) => l.code === value);
                  return isMobile ? (
                    <Flag src={lang?.image} alt={lang?.name} />
                  ) : (
                    <Stack direction="row" spacing={1}>
                      <Flag src={lang?.image} alt={lang?.name} />
                      <Typography fontSize={13}>{lang?.name}</Typography>
                    </Stack>
                  );
                }}
              >
                {languages.map((lang) => (
                  <MenuItem key={lang.code} value={lang.code}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Flag src={lang.image} alt={lang.name} />
                      {!isMobile && (
                        <Typography fontSize={13}>{lang.name}</Typography>
                      )}
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Notifications */}
            <IconButton onClick={() => navigate("/notification-center")}>
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* Profile */}
            <IconButton onClick={handleProfileMenuOpen}>
              <AccountCircle />
            </IconButton>

            {/* Logout */}
            <IconButton
              onClick={logout}
              sx={{
                backgroundColor: "#ff4d4f",
                color: "#fff",
                "&:hover": { backgroundColor: "#e03f3f" },
              }}
            >
              <LogoutIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {renderProfileMenu}
    </>
  );
};

export default Header;
