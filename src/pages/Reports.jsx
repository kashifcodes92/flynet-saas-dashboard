// src/pages/Reports.jsx
import React from "react";
import { 
  Box, Typography, Paper, Grid, Stack, Divider 
} from "@mui/material";

// MUI Icons
import BusinessIcon from "@mui/icons-material/Business";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BlockIcon from "@mui/icons-material/Block";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

export default function Reports() {
  // Mock stats — replace with API later
  const stats = {
    total: 128,
    active: 97,
    deactivated: 18,
    pending: 13,
    totalIncome: 542300.5,
    lastUpdated: "2025-12-07 14:32",
  };

  const currencyCode = "USD";

  const cards = [
    {
      id: "total",
      label: "Total Businesses",
      value: stats.total,
      icon: <BusinessIcon sx={{ fontSize: { xs: 18, sm: 22 }, color: "#0C2548" }} />,
    },
    {
      id: "active",
      label: "Active Businesses",
      value: stats.active,
      icon: <CheckCircleIcon sx={{ fontSize: { xs: 18, sm: 22 }, color: "#16A34A" }} />,
    },
    {
      id: "deactivated",
      label: "Deactivated Businesses",
      value: stats.deactivated,
      icon: <BlockIcon sx={{ fontSize: { xs: 18, sm: 22 }, color: "#DC2626" }} />,
    },
    {
      id: "pending",
      label: "Pending Businesses",
      value: stats.pending,
      icon: <PendingActionsIcon sx={{ fontSize: { xs: 18, sm: 22 }, color: "#D97706" }} />,
    },
    {
      id: "income",
      label: "Total Income",
      value: new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: currencyCode,
      }).format(stats.totalIncome),
      icon: <AttachMoneyIcon sx={{ fontSize: { xs: 18, sm: 22 }, color: "#17A34A" }} />,
    },
  ];

  return (
    <Box>
      {/* HEADER */}
      <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
        Reports Overview
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Business summary & income — quick snapshot for Super Admin
      </Typography>

      {/* RESPONSIVE KPI GRID */}
      <Grid container spacing={2}>
        {cards.map((c) => (
          <Grid item xs={12} sm={6} md={3} key={c.id}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.5, sm: 2 },
                borderRadius: 2,
                border: "1px solid #E8EDF2",
                height: "100%",
              }}
            >
              <Stack
                direction="row"
                spacing={{ xs: 1.5, sm: 2 }}
                alignItems="center"
              >
                {/* ICON CONTAINER */}
                <Box
                  sx={{
                    width: { xs: 32, sm: 40 },
                    height: { xs: 32, sm: 40 },
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "#F6F8FB",
                  }}
                >
                  {c.icon}
                </Box>

                {/* TEXT */}
                <Stack spacing={0.2}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: { xs: "0.75rem", sm: "0.875rem" } }}
                  >
                    {c.label}
                  </Typography>

                  <Typography
                    variant="h6"
                    fontWeight={700}
                    sx={{
                      fontSize: { xs: "1.1rem", sm: "1.25rem" },
                      color: "#0C2548",
                    }}
                  >
                    {c.value}
                  </Typography>

                  {c.id === "income" && (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontSize: { xs: "0.65rem", sm: "0.75rem" } }}
                    >
                      Currency: {currencyCode}
                    </Typography>
                  )}
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* FOOTER */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
        spacing={1}
      >
        <Typography variant="body2" color="text.secondary">
          Last updated: {stats.lastUpdated}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Detailed analytics coming soon (charts, filters, exports).
        </Typography>
      </Stack>
    </Box>
  );
}
