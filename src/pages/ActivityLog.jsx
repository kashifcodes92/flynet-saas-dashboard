// src/pages/ActivityLog.jsx
import React, { useState, useMemo, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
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
  Divider,
  useMediaQuery,
  IconButton,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import PrintIcon from "@mui/icons-material/Print";
import FilterListIcon from "@mui/icons-material/FilterList";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";

export default function ActivityLog() {
  const isMobile = useMediaQuery("(max-width:600px)");
  const [entries, setEntries] = useState(10);
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const mockReports = [
    { id: 1, date: "08/18/2025 09:15", user: "Admin", category: "Business", action: "Created Subscription", detail: "Subscription created for Demo Business" },
    { id: 2, date: "08/22/2025 12:30", user: "Super Admin", category: "Package", action: "Package Updated", detail: "Regular package was updated" },
    { id: 3, date: "09/03/2025 14:10", user: "Admin", category: "Settings", action: "SMTP Updated", detail: "Email settings configured" },
    // Adding mock rows for pagination demonstration
    ...Array.from({ length: 20 }, (_, i) => ({
      id: i + 4,
      date: `09/${(i % 28) + 4}/2025 10:00`,
      user: "System",
      category: "Audit",
      action: "Log Generated",
      detail: `Automated system check ${i + 1}`,
    })),
  ];

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mockReports.filter((row) =>
      Object.values(row).join(" ").toLowerCase().includes(q)
    );
  }, [search]);

  const totalPages = Math.ceil(filteredReports.length / entries);
  const paginatedRows = filteredReports.slice((currentPage - 1) * entries, currentPage * entries);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

  const navButtonStyle = {
    textTransform: "none",
    border: "1px solid #ddd",
    color: "#888",
    px: 1.5,
    py: 0.5,
    minWidth: "auto",
    fontSize: "0.85rem",
    borderRadius: "4px",
    "&:disabled": { color: "#ccc", cursor: "not-allowed" },
  };

  return (
    <Box sx={{ width: "100%", maxWidth: "100vw", overflowX: "hidden", p: isMobile ? 1 : 3, backgroundColor: "#f4f7fa", minHeight: "100vh" }}>
      
      {/* PAGE HEADER */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Box>
          <Typography variant="h5" fontWeight="800" color="#2c3e50">Activity Logs</Typography>
          <Typography variant="body2" color="text.secondary">View system activity logs & audits</Typography>
        </Box>
      </Stack>

      {/* MAIN CARD CONTAINER */}
      <Paper 
        elevation={0} 
        sx={{ 
          position: "relative",
          borderRadius: "8px", 
          border: "1px solid #e0e6ed", 
          display: "flex",
          flexDirection: "column",
          overflow: "hidden"
        }}
      >
        
        {/* TOOLBAR */}
        <Box sx={{ p: 2 }}>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
            <Button sx={toolButtonStyle} startIcon={<UploadFileOutlinedIcon fontSize="small"/>}>Export CSV</Button>
            <Button sx={toolButtonStyle} startIcon={<FileDownloadIcon fontSize="small"/>}>Export Excel</Button>
            <Button sx={toolButtonStyle} startIcon={<PrintIcon fontSize="small"/>}>Print</Button>
            <Button sx={toolButtonStyle} startIcon={<ViewColumnOutlinedIcon fontSize="small"/>}>Column visibility</Button>
            <Button sx={toolButtonStyle} startIcon={<UploadFileOutlinedIcon fontSize="small"/>}>Export PDF</Button>
          </Stack>

          <Stack direction={isMobile ? "column" : "row"} justifyContent="space-between" alignItems="center" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="body2">Show</Typography>
              <Select 
                size="small" 
                value={entries} 
                onChange={(e) => {setEntries(Number(e.target.value)); setCurrentPage(1);}} 
                sx={{ height: 32, minWidth: 65 }}
              >
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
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

        {/* TABLE WRAPPER WITH INTERNAL HORIZONTAL SCROLL */}
        <Box
          sx={{
            width: "100%",
            overflowX: "auto",
            borderTop: "1px solid #eee",
            "&::-webkit-scrollbar": { height: "12px" },
            "&::-webkit-scrollbar-track": { backgroundColor: "#f1f1f1" },
            "&::-webkit-scrollbar-thumb": { 
              backgroundColor: "#999", 
              borderRadius: "10px",
              border: "3px solid #f1f1f1" 
            },
          }}
        >
          <Table size="small" sx={{ minWidth: 1000 }}>
            <TableHead sx={{ backgroundColor: "#fafbfc" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "700", width: 180 }}>Date</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>User</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Category</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Action</TableCell>
                <TableCell sx={{ fontWeight: "700" }}>Details</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {paginatedRows.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell sx={{ whiteSpace: "nowrap" }}>{row.date}</TableCell>
                  <TableCell>{row.user}</TableCell>
                  <TableCell>{row.category}</TableCell>
                  <TableCell>{row.action}</TableCell>
                  <TableCell>{row.detail}</TableCell>
                </TableRow>
              ))}

              {filteredReports.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                    <Typography color="text.secondary">No reports found</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Box>

        {/* FOOTER PAGINATION */}
        <Box sx={{ p: 2, borderTop: "1px solid #eee", backgroundColor: "#fff" }}>
          <Stack direction={isMobile ? "column" : "row"} justifyContent="space-between" alignItems="center" spacing={2}>
            <Typography variant="body2" color="#666">
              Showing {(currentPage - 1) * entries + 1} to {Math.min(currentPage * entries, filteredReports.length)} of {filteredReports.length} entries
            </Typography>

            <Stack direction="row" spacing={0} alignItems="center">
              <Button 
                disabled={currentPage === 1} 
                onClick={() => setCurrentPage(prev => prev - 1)}
                sx={{ ...navButtonStyle, borderRadius: "4px 0 0 4px" }}
              >
                Previous
              </Button>
              <Button 
                sx={{ 
                  ...navButtonStyle, 
                  borderRadius: 0, 
                  borderLeft: "none", 
                  backgroundColor: "#337ab7", 
                  color: "#fff",
                  "&:hover": { backgroundColor: "#286090" } 
                }}
              >
                {currentPage}
              </Button>
              <Button 
                disabled={currentPage >= totalPages} 
                onClick={() => setCurrentPage(prev => prev + 1)}
                sx={{ ...navButtonStyle, borderRadius: "0 4px 4px 0", borderLeft: "none" }}
              >
                Next
              </Button>
            </Stack>
          </Stack>
        </Box>

        {/* SQUARE GO-UP BUTTON (Strictly Inside Card) */}
        <IconButton
          onClick={handleScrollToTop}
          sx={{
            position: "absolute",
            bottom: 75,
            right: 15,
            backgroundColor: "#7f8c8d",
            color: "#fff",
            borderRadius: "4px", 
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