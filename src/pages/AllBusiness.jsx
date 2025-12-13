// src/pages/AllBusiness.jsx
import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Button,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Divider,
  useMediaQuery,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import { useNavigate } from "react-router-dom";

/* ---------------- MOCK DATA (UNCHANGED) ---------------- */

const mockRows = [
  {
    id: "BUS-0001",
    registeredOn: "08/18/2025 18:42",
    businessName: "Manufactures Demo",
    owner: "Mr. Mike Lee",
    email: "manufactorer-demo@demo.com",
    contactNumbers: "C, S, USA · (front of XYZ) Z",
    status: "Active",
    subscription: "10/20/2025 - 11/19/2025",
    createdBy: "Admin",
  },
  {
    id: "BUS-0002",
    registeredOn: "08/19/2025 09:15",
    businessName: "Retail Hub",
    owner: "Ms. Jane Smith",
    email: "jane@retailhub.com",
    contactNumbers: "NY · (Store #12)",
    status: "Active",
    subscription: "03/01/2025 - 03/01/2026",
    createdBy: "Admin",
  },
  {
    id: "BUS-0003",
    registeredOn: "09/02/2025 11:22",
    businessName: "Corner Deli",
    owner: "Mr. David Park",
    email: "david@cornerdeli.com",
    contactNumbers: "CA · (Corner St.)",
    status: "Pending",
    subscription: "—",
    createdBy: "Admin",
  },
];

const statusColor = (s) => {
  if (s === "Active") return "success";
  if (s === "Pending") return "warning";
  return "default";
};

export default function AllBusiness() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");

  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(25);
  const [rows] = useState(mockRows);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [
        r.businessName,
        r.owner,
        r.email,
        r.id,
        r.contactNumbers,
        r.createdBy,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [rows, search]);

  return (
    <Box>
      {/* ---------------- HEADER ---------------- */}
      <Stack
        direction={isMobile ? "column" : "row"}
        justifyContent="space-between"
        alignItems={isMobile ? "flex-start" : "center"}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight="700">
            All Businesses
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage all business
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} flexWrap="wrap">
          <Button
            startIcon={<FilterListIcon />}
            variant="outlined"
            onClick={() => setFilterOpen((s) => !s)}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Filters
          </Button>

          <Button
            startIcon={<AddIcon />}
            variant="contained"
            onClick={() => navigate("/add-business")}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              backgroundColor: "#0C2548",
            }}
          >
            Add
          </Button>
        </Stack>
      </Stack>

      <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: "1px solid #E8EDF2" }}>
        {/* ---------------- TOOLBAR ---------------- */}
        <Stack
          direction={isMobile ? "column" : "row"}
          spacing={2}
          justifyContent="space-between"
          alignItems={isMobile ? "stretch" : "center"}
          sx={{ mb: 2 }}
        >
          <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center">
            <Typography variant="body2">Show</Typography>

            <FormControl size="small" sx={{ minWidth: 80 }}>
              <Select
                value={entries}
                onChange={(e) => setEntries(Number(e.target.value))}
              >
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
              </Select>
            </FormControl>

            <Typography variant="body2">entries</Typography>

            <Button size="small" startIcon={<UploadFileOutlinedIcon />}>CSV</Button>
            <Button size="small" startIcon={<FileDownloadOutlinedIcon />}>Excel</Button>
            <Button size="small" startIcon={<PrintOutlinedIcon />}>Print</Button>
            <Button size="small" startIcon={<ViewColumnOutlinedIcon />}>Columns</Button>
            <Button size="small" startIcon={<UploadFileOutlinedIcon />}>PDF</Button>
          </Stack>

          <TextField
            size="small"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        {/* ---------------- FILTER PANEL ---------------- */}
        {filterOpen && (
          <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 1 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography variant="body2">
                Filter placeholder — add filters here
              </Typography>
              <Button
                size="small"
                variant="contained"
                onClick={() => setFilterOpen(false)}
                sx={{ ml: "auto", textTransform: "none" }}
              >
                Apply
              </Button>
            </Stack>
          </Paper>
        )}

        {/* ---------------- TABLE ---------------- */}
        <Box sx={{ mt: 1, overflowX: isMobile ? "auto" : "visible" }}>
          <Table size="small" sx={{ minWidth: isMobile ? 1000 : "unset" }}>
            <TableHead sx={{ backgroundColor: "#FBFCFE" }}>
              <TableRow>
                <TableCell sx={{ width: 180 }}>Registered on</TableCell>
                <TableCell>Business Name</TableCell>
                <TableCell>Owner</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Business contact numbers</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Current Subscription</TableCell>
                <TableCell>Created by</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filtered.slice(0, entries).map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.registeredOn}</TableCell>
                  <TableCell>
                    <Typography fontWeight={600}>{row.businessName}</Typography>
                  </TableCell>
                  <TableCell>{row.owner}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.contactNumbers}</TableCell>
                  <TableCell>
                    <Chip label={row.status} color={statusColor(row.status)} size="small" />
                  </TableCell>
                  <TableCell>{row.subscription}</TableCell>
                  <TableCell>{row.createdBy}</TableCell>
                  <TableCell align={isMobile ? "left" : "center"}>
                    <Stack direction="column" spacing={0.5} alignItems="flex-start">
                      <Button size="small" variant="outlined" sx={{ minWidth: 84 }}>
                        Manage
                      </Button>
                      <Button size="small" variant="contained" color="info" sx={{ minWidth: 84 }}>
                        Add Subscription
                      </Button>
                      <Stack direction="row" spacing={1}>
                        <Button size="small" color="error">Deactivate</Button>
                        <Button size="small" sx={{ color: "#0C2548" }}>Delete</Button>
                      </Stack>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}

              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 8 }}>
                    <Typography color="text.secondary">No businesses found</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>

        {/* ---------------- PAGINATION ---------------- */}
        <Divider sx={{ mt: 2 }} />
        <Stack direction="row" justifyContent="flex-end" sx={{ mt: 1 }}>
          <Typography variant="body2">Page 1 of 1</Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
