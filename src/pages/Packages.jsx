// src/pages/Packages.jsx
import React from "react";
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
  useMediaQuery,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

export default function Packages() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <Box
      sx={{
        pt: "72px",              // ✅ FIX: pushes content below fixed header
        px: { xs: 2, sm: 3 },
      }}
    >
      {/* ---------- PAGE HEADER ---------- */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight="700">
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
            alignSelf: { xs: "stretch", sm: "auto" }, // ✅ mobile-friendly
          }}
        >
          Add
        </Button>
      </Stack>

      {/* ---------- PACKAGES GRID ---------- */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <PackageCard
            title="Starter - Free"
            status="Active"
            features={[
              "1 Business Locations",
              "2 Users",
              "30 Products",
              "30 Invoices",
              "10 Trial Days",
              "Essentials Module",
              "WooCommerce Module",
            ]}
            priceText="Free for 1 Months"
            footer="Give it a test drive…"
            onClick={() => navigate("/package-subscription")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <PackageCard
            title="Regular"
            status="Active"
            features={[
              "Unlimited Business Locations",
              "Unlimited Users",
              "Unlimited Products",
              "Unlimited Invoices",
              "10 Trial Days",
              "Repair Module",
            ]}
            priceText="$ 199.99 / 1 Months"
            footer="For Small Shops"
            onClick={() => navigate("/package-subscription")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <PackageCard
            title="Unlimited"
            status="Active"
            features={[
              "Unlimited Business Locations",
              "Unlimited Users",
              "Unlimited Products",
              "Unlimited Invoices",
              "10 Trial Days",
            ]}
            priceText="$ 599.99 / 1 Months"
            footer="For Large Business"
            onClick={() => navigate("/package-subscription")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <PackageCard
            title="Business"
            status="Inactive"
            inactive
            features={[
              "10 Business Locations",
              "50 Users",
              "15000 Products",
              "1000 Invoices",
              "10 Trial Days",
            ]}
            priceText="$ 259.99 / 1 Months"
            footer="For Small & Growing Shops…"
            onClick={() => navigate("/package-subscription")}
          />
        </Grid>
      </Grid>
    </Box>
  );
}

/* ---------- CARD ---------- */
function PackageCard({
  title,
  status,
  features,
  priceText,
  footer,
  inactive,
  onClick,
}) {
  const borderColor = inactive ? "#FF4D4D" : "#1BC744";

  return (
    <Card
      onClick={onClick}
      elevation={0}
      sx={{
        height: "100%",
        cursor: "pointer",
        borderRadius: 3,
        border: "1px solid #E1E7EF",
        transition: "0.2s",
        "&:hover": {
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <Box
        sx={{
          height: 4,
          backgroundColor: borderColor,
          borderRadius: "12px 12px 0 0",
        }}
      />

      <CardContent>
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={1}
        >
          <Typography fontWeight="700">{title}</Typography>

          <Chip
            label={status}
            size="small"
            sx={{
              backgroundColor: inactive ? "#FFD6D6" : "#D2F7DF",
              color: inactive ? "#C62828" : "#16A34A",
              height: 22,
            }}
          />

          <IconButton size="small">
            <EditIcon sx={{ fontSize: 16 }} />
          </IconButton>
          <IconButton size="small">
            <DeleteIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Stack>

        <Stack spacing={0.4} sx={{ my: 2 }} alignItems="center">
          {features.map((f, i) => (
            <Typography key={i} sx={{ fontSize: 13 }}>
              {f}
            </Typography>
          ))}
        </Stack>

        <Typography
          fontWeight="700"
          textAlign="center"
          sx={{ fontSize: 18 }}
        >
          {priceText}
        </Typography>

        <Divider sx={{ my: 1 }} />

        <Typography textAlign="center" sx={{ fontSize: 12 }}>
          {footer}
        </Typography>
      </CardContent>
    </Card>
  );
}
