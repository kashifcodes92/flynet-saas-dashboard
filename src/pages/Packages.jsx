// src/pages/Packages.jsx
import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Chip,
  IconButton,
  Divider,
  Grid,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import { useNavigate } from "react-router-dom";

export default function Packages() {
  const navigate = useNavigate();

  // UI STATE (mock, API-ready)
  const [packages, setPackages] = useState([
    {
      id: 1,
      title: "Starter Package",
      price: "$199.99 / 1 Year",
      cameras: 10,
      users: 10,
      description: "Basic package for small businesses",
      active: true,
    },
    {
      id: 2,
      title: "Premium Package",
      price: "$50 / 1 Month",
      cameras: 50,
      users: 50,
      description: "Advanced package for growing businesses",
      active: true,
    },
    {
      id: 3,
      title: "Anual Package",
      price: "$500 / 6 Months",
      cameras: 10,
      users: 10,
      description: "yearly package",
      active: true,
    },
    {
      id: 4,
      title: "1cam package",
      price: "$10 / 1 Month",
      cameras: 1,
      users: 1,
      description: "1 cam package",
      active: true,
    },
    {
      id: 5,
      title: "Interval test",
      price: "$2600 / 1 Month",
      cameras: 5,
      users: 10,
      description: "test",
      active: true,
    },
  ]);

  const toggleStatus = (id) => {
    setPackages((prev) =>
      prev.map((pkg) =>
        pkg.id === id ? { ...pkg, active: !pkg.active } : pkg
      )
    );
  };

  return (
    <Box sx={{ pt: "72px", px: { xs: 2, sm: 3 } }}>
      {/* HEADER */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Packages
          </Typography>
          <Typography variant="body2" color="text.secondary">
            All Packages
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => navigate("/package-subscription")}
          sx={{
            backgroundColor: "#0C2548",
            borderRadius: 2,
            textTransform: "none",
            px: 3,
          }}
        >
          Add
        </Button>
      </Stack>

      {/* GRID */}
      <Grid container spacing={3}>
        {packages.map((pkg) => (
          <Grid item xs={12} sm={6} md={4} key={pkg.id}>
            <PackageCard
              data={pkg}
              onToggle={() => toggleStatus(pkg.id)}
              onEdit={() =>
                navigate("/package-subscription", {
                  state: {
                    mode: "edit",
                    package: pkg,
                  },
                })
              }
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

/* ---------- CARD ---------- */
function PackageCard({ data, onToggle, onEdit }) {
  const { title, price, cameras, users, description, active } = data;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #E1E7EF",
        overflow: "hidden",
      }}
    >
      {/* TOP STRIP */}
      <Box
        sx={{
          height: 4,
          bgcolor: active ? "#22C55E" : "#EF4444",
        }}
      />

      <CardContent sx={{ p: 2.5 }}>
        {/* TITLE ROW */}
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography fontWeight={700}>{title}</Typography>

          <Chip
            label={active ? "Active" : "Inactive"}
            size="small"
            clickable
            onClick={onToggle}
            sx={{
              bgcolor: active ? "#DCFCE7" : "#FEE2E2",
              color: active ? "#16A34A" : "#DC2626",
              height: 22,
              cursor: "pointer",
            }}
          />

          <Box sx={{ ml: "auto" }}>
            <IconButton size="small" onClick={onEdit}>
              <EditIcon fontSize="small" />
            </IconButton>

            <IconButton size="small">
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        </Stack>

        {/* FEATURES */}
        <Stack direction="row" spacing={2} sx={{ my: 1.5 }}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <VideocamOutlinedIcon fontSize="small" />
            <Typography fontSize={13}>Cameras: {cameras}</Typography>
          </Stack>

          <Stack direction="row" spacing={0.5} alignItems="center">
            <PeopleOutlineOutlinedIcon fontSize="small" />
            <Typography fontSize={13}>Users: {users}</Typography>
          </Stack>
        </Stack>

        {/* PRICE */}
        <Typography fontWeight={700} sx={{ fontSize: 18, mb: 1 }}>
          {price}
        </Typography>

        <Divider sx={{ my: 1 }} />

        {/* FOOTER */}
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
