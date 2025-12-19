import React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  Skeleton,
} from "@mui/material";

// Icons
import BusinessIcon from "@mui/icons-material/Business";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BlockIcon from "@mui/icons-material/Block";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CameraAltIcon from "@mui/icons-material/CameraAlt";

export default function Reports() {
  /* ---------------- KPI DATA (UI ONLY) ---------------- */
  const kpis = [
    {
      label: "Registered Businesses",
      value: 40,
      icon: <BusinessIcon />,
      color: "#1E3A8A",
    },
    {
      label: "Active Businesses",
      value: 32,
      icon: <CheckCircleIcon />,
      color: "#10B981",
    },
    {
      label: "Inactive Businesses",
      value: 8,
      icon: <BlockIcon />,
      color: "#EF4444",
    },
    {
      label: "Total Income",
      value: "$12,450",
      icon: <AttachMoneyIcon />,
      color: "#22C55E",
    },
    {
      label: "Total Cameras",
      value: 105,
      icon: <CameraAltIcon />,
      color: "#14B8A6",
    },
  ];

  const packageIncome = [
    { name: "Basic", businesses: 12, income: "$1,200" },
    { name: "Pro", businesses: 15, income: "$4,500" },
    { name: "Enterprise", businesses: 5, income: "$6,750" },
  ];

  return (
    <Box sx={{ px: { xs: 1, sm: 2 }, pb: 4 }}>
      {/* PAGE TITLE */}
      <Typography
        sx={{
          fontSize: { xs: 18, sm: 22 },
          fontWeight: 700,
          color: "#0C2548",
          mb: 2,
        }}
      >
        Reports
      </Typography>

      {/* KPI CARDS */}
      <Grid container spacing={2}>
        {kpis.map((kpi, i) => (
          <Grid item xs={12} sm={6} md={4} lg={2.4} key={i}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                borderRadius: 2,
                border: "1px solid #E8EDF2",
                display: "flex",
                overflow: "hidden",
              }}
            >
              {/* ICON STRIP */}
              <Box
                sx={{
                  width: 56,
                  bgcolor: kpi.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                }}
              >
                {kpi.icon}
              </Box>

              {/* CONTENT */}
              <Box sx={{ p: 2 }}>
                <Typography
                  variant="body2"
                  sx={{ color: "#6B7280", mb: 0.5 }}
                >
                  {kpi.label}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#0C2548",
                  }}
                >
                  {kpi.value}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* STATISTICS SECTION */}
      <Paper
        elevation={0}
        sx={{
          mt: 4,
          borderRadius: 2,
          border: "1px solid #E8EDF2",
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography fontWeight={600}>Statistics</Typography>
        </Box>

        <Divider />

        <Grid container>
          {/* LEFT — CHART SKELETONS */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              p: 2,
              borderRight: { md: "1px solid #E8EDF2" },
            }}
          >
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Business & Camera Statistics
            </Typography>

            <Paper
              elevation={0}
              sx={{
                borderRadius: 2,
                bgcolor: "#F8FAFC",
                p: 2,
              }}
            >
              <Grid container spacing={3}>
                {/* DONUT PLACEHOLDER */}
                <Grid item xs={12} sm={6}>
                  <Stack alignItems="center" spacing={1}>
                    <Skeleton
                      variant="circular"
                      width={120}
                      height={120}
                    />
                    <Skeleton width={120} height={16} />
                    <Skeleton width={80} height={14} />
                  </Stack>
                </Grid>

                {/* SECOND DONUT PLACEHOLDER */}
                <Grid item xs={12} sm={6}>
                  <Stack alignItems="center" spacing={1}>
                    <Skeleton
                      variant="circular"
                      width={120}
                      height={120}
                    />
                    <Skeleton width={120} height={16} />
                    <Skeleton width={80} height={14} />
                  </Stack>
                </Grid>

                {/* BAR CHART PLACEHOLDER */}
                <Grid item xs={12}>
                  <Stack spacing={1}>
                    {[1, 2, 3, 4].map((i) => (
                      <Skeleton
                        key={i}
                        variant="rectangular"
                        height={12}
                        sx={{ borderRadius: 1 }}
                      />
                    ))}
                  </Stack>
                </Grid>
              </Grid>

              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  textAlign: "center",
                  color: "#94A3B8",
                  mt: 2,
                }}
              >
                Charts will appear once analytics data is available
              </Typography>
            </Paper>
          </Grid>

          {/* RIGHT — PACKAGE TABLE */}
          <Grid item xs={12} md={6} sx={{ p: 2 }}>
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Package-Wise Income
            </Typography>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Package Name</TableCell>
                    <TableCell align="center">
                      Active Businesses
                    </TableCell>
                    <TableCell align="right">
                      Total Income
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {packageIncome.map((row, i) => (
                    <TableRow key={i}>
                      <TableCell>{row.name}</TableCell>
                      <TableCell align="center">
                        {row.businesses}
                      </TableCell>
                      <TableCell align="right">
                        {row.income}
                      </TableCell>
                    </TableRow>
                  ))}

                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>
                      Total
                    </TableCell>
                    <TableCell />
                    <TableCell
                      align="right"
                      sx={{ fontWeight: 600 }}
                    >
                      $12,450
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
