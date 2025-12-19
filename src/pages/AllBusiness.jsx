// src/pages/AllBusiness.jsx
import React, { useState, useMemo, useEffect } from "react";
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
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import PrintOutlinedIcon from "@mui/icons-material/PrintOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useNavigate } from "react-router-dom";

/* ---------------- MOCK DATA ---------------- */
const generateMockData = () => {
  return Array.from({ length: 33 }, (_, i) => ({
    id: `BUS-00${i + 1}`,
    registeredOn: `12/${(i % 28) + 1}/2025 10:30`,
    businessName: `Business Corp ${i + 1}`,
    owner: `Owner Name ${i + 1}`,
    email: `contact${i + 1}@biz.com`,
    contactNumbers: `+92-300-100000${i}`,
    status: i % 5 === 0 ? "Inactive" : i % 3 === 0 ? "Pending" : "Active",
    subscription: "Premium",
    createdBy: "Admin",
  }));
};

const statusColor = (s) => {
  if (s === "Active") return "success";
  if (s === "Pending") return "warning";
  if (s === "Inactive") return "error";
  return "default";
};

export default function AllBusiness() {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [rows] = useState(generateMockData());

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => Object.values(r).join(" ").toLowerCase().includes(q));
  }, [rows, search]);

  const totalPages = Math.ceil(filtered.length / entries);
  const paginatedRows = filtered.slice((currentPage - 1) * entries, currentPage * entries);

  const toolButtonStyle = {
    textTransform: "none",
    fontSize: "0.75rem",
    border: "1px solid #ddd",
    color: "#888",
    borderRadius: "6px",
    px: 1.5,
    py: 0.5,
    minWidth: "auto",
    backgroundColor: "#fff",
  };

  return (
    // Outer container: Set to 100vw and overflow hidden to prevent page scroll
    <Box sx={{ width: "100%", maxWidth: "100vw", overflowX: "hidden", p: isMobile ? 1 : 3, backgroundColor: "#f4f7fa", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h5" fontWeight="800" color="#2c3e50">All Businesses</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={() => navigate("/add-business")}
          sx={{ backgroundColor: "#0C2548", textTransform: "none", borderRadius: "6px" }}
        >
          Add
        </Button>
      </Stack>

      {/* CARD: Set position relative and overflow hidden */}
      <Paper 
        elevation={0} 
        sx={{ 
          position: "relative",
          borderRadius: "8px", 
          border: "1px solid #e0e6ed",
          width: "100%",
          overflow: "hidden", // Crucial: contains everything inside the card boundaries
          display: "flex",
          flexDirection: "column"
        }}
      >
        
        {/* TOOLBAR */}
        <Box sx={{ p: 2 }}>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
            <Button sx={toolButtonStyle} startIcon={<UploadFileOutlinedIcon fontSize="small"/>}>Export CSV</Button>
            <Button sx={toolButtonStyle} startIcon={<FileDownloadOutlinedIcon fontSize="small"/>}>Export Excel</Button>
            <Button sx={toolButtonStyle} startIcon={<PrintOutlinedIcon fontSize="small"/>}>Print</Button>
            <Button sx={toolButtonStyle} startIcon={<ViewColumnOutlinedIcon fontSize="small"/>}>Column visibility</Button>
            <Button sx={toolButtonStyle} startIcon={<UploadFileOutlinedIcon fontSize="small"/>}>Export PDF</Button>
          </Stack>

          <Stack direction={isMobile ? "column" : "row"} justifyContent="space-between" alignItems="center" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="body2">Show</Typography>
              <Select size="small" value={entries} onChange={(e) => {setEntries(e.target.value); setCurrentPage(1);}} sx={{ height: 32, minWidth: 65 }}>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={25}>50</MenuItem>
              </Select>
              <Typography variant="body2">entries</Typography>
            </Stack>

            <TextField
              size="small"
              placeholder="Search..."
              value={search}
              onChange={(e) => {setSearch(e.target.value); setCurrentPage(1);}}
              sx={{ width: isMobile ? "100%" : 250 }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small"/></InputAdornment> }}
            />
          </Stack>
        </Box>

        {/* INTERNAL TABLE SCROLL: The only part that scrolls */}
        <Box
          sx={{
            width: "100%",
            overflowX: "auto", 
            borderTop: "1px solid #eee",
            backgroundColor: "#fff",
            // Custom scrollbar styling (Visible and Grey like your screenshot)
            "&::-webkit-scrollbar": { height: "12px" },
            "&::-webkit-scrollbar-track": { backgroundColor: "#f1f1f1" },
            "&::-webkit-scrollbar-thumb": { 
              backgroundColor: "#999", 
              borderRadius: "10px",
              border: "2px solid #f1f1f1" 
            },
          }}
        >
          <Table sx={{ minWidth: 1500 }}>
            <TableHead sx={{ backgroundColor: "#fafbfc" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "700" }}>Registered On</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Business Name</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Owner</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Email</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Contact</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Subscription</TableCell>
                <TableCell sx={{ fontWeight: "700" }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedRows.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>{row.registeredOn}</TableCell>
                  <TableCell sx={{ fontWeight: "600" }}>{row.businessName}</TableCell>
                  <TableCell>{row.owner}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.contactNumbers}</TableCell>
                  <TableCell><Chip label={row.status} color={statusColor(row.status)} size="small" /></TableCell>
                  <TableCell>{row.subscription}</TableCell>
                  <TableCell align="center">
                    <Stack direction="row" spacing={0.5} justifyContent="center">
                      <Button size="small" variant="outlined" sx={{ textTransform: "none" }}>Manage</Button>
                      <Button size="small" variant="contained" color="info" sx={{ textTransform: "none" }}>Add Sub</Button>
                      <Button size="small" color="error" sx={{ textTransform: "none" }}>Deactivate</Button>
                      <Button size="small" sx={{ color: "#0C2548", textTransform: "none" }}>Delete</Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        {/* FOOTER: Pagination matches image_9c3074.png */}
        <Box sx={{ p: 2, borderTop: "1px solid #eee", backgroundColor: "#fff" }}>
          <Stack direction={isMobile ? "column" : "row"} justifyContent="space-between" alignItems="center" spacing={2}>
            <Typography variant="body2" color="#666">
              Showing {(currentPage - 1) * entries + 1} to {Math.min(currentPage * entries, filtered.length)} of {filtered.length} entries
            </Typography>

            <Stack direction="row" spacing={0} alignItems="center">
              <Button 
                disabled={currentPage === 1} 
                onClick={() => setCurrentPage(c => c - 1)}
                sx={{ textTransform: "none", border: "1px solid #ddd", color: "#888", borderRadius: "4px 0 0 4px", px: 2 }}
              >
                Previous
              </Button>
              <Button 
                sx={{ 
                  textTransform: "none", border: "1px solid #ddd", borderLeft: "none", 
                  borderRadius: 0, backgroundColor: "#337ab7", color: "#fff", px: 2,
                  "&:hover": { backgroundColor: "#286090" } 
                }}
              >
                {currentPage}
              </Button>
              <Button 
                disabled={currentPage >= totalPages} 
                onClick={() => setCurrentPage(c => c + 1)}
                sx={{ textTransform: "none", border: "1px solid #ddd", borderLeft: "none", color: "#888", borderRadius: "0 4px 4px 0", px: 2 }}
              >
                Next
              </Button>
            </Stack>
          </Stack>
        </Box>

        {/* GO-UP BUTTON: Strictly inside card above pagination bar */}
        <IconButton
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          sx={{
            position: "absolute",
            bottom: 75, 
            right: 15,
            backgroundColor: "#7f8c8d",
            color: "#fff",
            borderRadius: "4px", // Square shape from SS
            width: 36,
            height: 36,
            zIndex: 5,
            "&:hover": { backgroundColor: "#636e72" }
          }}
        >
          <KeyboardArrowUpIcon fontSize="small" />
        </IconButton>
      </Paper>
    </Box>
  );
}