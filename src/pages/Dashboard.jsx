// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Stack,
  useTheme,
  ButtonBase,
  useMediaQuery,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

/**
 * Dashboard with responsive, clickable Stat Cards
 */

const stats = [
  {
    id: "all-business",
    label: "All Business",
    value: "501",
    icon: "/assets/icons/business.svg",
    route: "/all-business",
  },
  {
    id: "pending",
    label: "In-active Businesses",
    value: "01",
    icon: "/assets/icons/pending.svg",
    route: "/all-business?filter=pending",
  },
  {
    id: "due",
    label: "Notifications",
    value: "01",
    icon: "/assets/icons/payment.svg",
    route: "/notification-center",
  },
  {
    id: "profit",
    label: "Reports",
    value: "$500",
    icon: "/assets/icons/profit.svg",
    valueColor: "#17A34A",
    route: "/reports",
  },
];

function StatCard({ stat }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <ButtonBase
      onClick={() => navigate(stat.route)}
      sx={{
        width: "100%",
        textAlign: "left",
        borderRadius: 2,
        display: "block",
      }}
      disableRipple
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 2.5 },
          borderRadius: 2,
          border: "1px solid rgba(14, 30, 37, 0.06)",
          minHeight: { xs: 80, sm: 96 },
          width: "100%",
          display: "flex",
          alignItems: "center",
          transition: "all 0.2s ease",
          cursor: "pointer",

          // 🔽 MOBILE: disable translate to avoid overflow/jump
          "&:hover": isMobile
            ? {}
            : {
                borderColor: "#0C2548",
                backgroundColor: "rgba(12,37,72,0.04)",
                transform: "translateY(-2px)",
              },
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: theme.palette.background.default,
              border: "1px solid rgba(14,30,37,0.03)",
              flexShrink: 0,
            }}
          >
            <img
              src={stat.icon}
              alt={stat.label}
              style={{ width: 26, height: 26, objectFit: "contain" }}
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              {stat.label}
            </Typography>
            <Typography
              variant="h5"
              fontWeight="700"
              sx={{
                color: stat.valueColor
                  ? stat.valueColor
                  : theme.palette.text.primary,
                mt: 0.5,
              }}
            >
              {stat.value}
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </ButtonBase>
  );
}

export default function Dashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:600px)");

  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapComponents, setMapComponents] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function loadLeaflet() {
      try {
        const rl = await import("react-leaflet");
        const L = await import("leaflet");
        if (!mounted) return;
        setMapComponents({ ...rl, L });
        setMapLoaded(true);
      } catch (err) {
        console.warn("react-leaflet not available — showing placeholder map");
      }
    }

    loadLeaflet();
    return () => {
      mounted = false;
    };
  }, []);

  const center = [51.505, -0.09];
  const zoom = 13;

  return (
    <Box>
      {/* Top row — Title */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" }, // 🔽 MOBILE STACK
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 3,
          gap: { xs: 1, sm: 0 },
        }}
      >
        <Typography variant="h5" fontWeight="700">
          Welcome Super
        </Typography>
      </Box>

      {/* 🔥 Responsive & Clickable Stat Cards */}
      <Grid
        container
        spacing={{ xs: 2, sm: 3, md: 4, lg: 5 }} // 🔽 MOBILE SAFE
        sx={{ mb: 3 }}
      >
        {stats.map((s) => (
          <Grid
            item
            key={s.id}
            xs={12}
            sm={6}
            md={3}
            display="flex"
          >
            <StatCard stat={s} />
          </Grid>
        ))}
      </Grid>

      {/* Map Area */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          border: "1px solid rgba(14,30,37,0.06)",
          p: 2,
          minHeight: { xs: 280, sm: 420 }, // 🔽 MOBILE HEIGHT FIX
          backgroundColor: "rgba(255,255,255,0.98)",
          overflow: "hidden",
        }}
      >
        {mapComponents ? (
          <MapPlaceholderWithLeaflet
            mapComponents={mapComponents}
            center={center}
            zoom={zoom}
            isMobile={isMobile}
          />
        ) : (
          <Box
            sx={{
              height: { xs: 260, sm: 404 }, // 🔽 MOBILE HEIGHT FIX
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundImage: `url(/assets/map-placeholder.png)`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: 1,
            }}
          />
        )}
      </Paper>
    </Box>
  );
}

function MapPlaceholderWithLeaflet({ mapComponents, center, zoom, isMobile }) {
  const { MapContainer, TileLayer, Marker, Popup } = mapComponents;

  return (
    <Box sx={{ height: isMobile ? 260 : 404, width: "100%" }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center}>
          <Popup>Flynet demo marker</Popup>
        </Marker>
      </MapContainer>
    </Box>
  );
}
