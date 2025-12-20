// src/pages/Communicator.jsx
import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Button,
  Divider,
  TextField,
  MenuItem,
  Select,
  Checkbox,
  FormControlLabel,
  IconButton,
  Chip,
  useMediaQuery,
} from "@mui/material";

import SendIcon from "@mui/icons-material/Send";
import MessageIcon from "@mui/icons-material/Message";
import VisibilityIcon from "@mui/icons-material/Visibility";


// ---- TipTap ----
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";

/* ---------------- MOCK HISTORY ---------------- */
const mockHistory = [
  {
    id: 1,
    subject: "11",
    message: "111",
    date: "Dec 18, 2025, 07:13 PM",
    recipients: "All Users",
    type: "Info",
  },
  {
    id: 2,
    subject: "za",
    message: "",
    date: "Dec 18, 2025, 07:12 PM",
    recipients: "All Businesses",
    type: "Info",
  },
  {
    id: 3,
    subject: "22",
    message: "number test",
    date: "Dec 18, 2025, 12:48 AM",
    recipients: "All Users",
    type: "Info",
  },
];

export default function Communicator() {
  const isMobile = useMediaQuery("(max-width:600px)");

  const [recipient, setRecipient] = useState("All Users (SaaS + VMS)");
  const [type, setType] = useState("Info");
  const [subject, setSubject] = useState("");
  const [emailAlso, setEmailAlso] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: "Type your message here...",
      }),
    ],
    content: "",
  });

  const handleSend = () => {
    alert("Message sent (UI only)");
  };

  return (
    <Box>
      {/* ================= HEADER ================= */}
      <Typography fontWeight={700} fontSize={22} sx={{ mb: 0.5 }}>
        Communicator
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Send messages and push notifications to users across SaaS Dashboard and VMS
      </Typography>

      {/* ================= COMPOSE ================= */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          borderRadius: 2,
          border: "1px solid #E5E7EB",
          mb: 4,
        }}
      >
        {/* TITLE */}
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
          <MessageIcon fontSize="small" />
          <Typography fontWeight={600}>Compose Message</Typography>
        </Stack>

        {/* RECIPIENTS + TYPE */}
        <Stack
          direction={isMobile ? "column" : "row"}
          spacing={2}
          sx={{ mb: 2 }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption">Recipients*</Typography>
            <Select
              size="small"
              fullWidth
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            >
              <MenuItem value="All Users (SaaS + VMS)">
                All Users (SaaS + VMS)
              </MenuItem>
              <MenuItem value="All Businesses">All Businesses</MenuItem>
              <MenuItem value="Business Admins">Business Admins</MenuItem>
            </Select>
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography variant="caption">Notification Type*</Typography>
            <Select
              size="small"
              fullWidth
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <MenuItem value="Info">Info</MenuItem>
              <MenuItem value="Warning">Warning</MenuItem>
              <MenuItem value="Alert">Alert</MenuItem>
              <MenuItem value="Promo">Promotion</MenuItem>
              <MenuItem value="System">System</MenuItem>
            </Select>
          </Box>
        </Stack>

        {/* SUBJECT */}
        <TextField
          label="Subject*"
          size="small"
          fullWidth
          sx={{ mb: 2 }}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        {/* MESSAGE */}
        <Typography variant="caption" sx={{ mb: 0.5, display: "block" }}>
          Message Content*
        </Typography>
        <Box
          sx={{
            border: "1px solid #CBD5E1",
            borderRadius: 1,
            minHeight: 160,
            p: 1.5,
            mb: 2,
          }}
        >
          <EditorContent editor={editor} />
        </Box>

        {/* EMAIL + ACTIONS */}
        <Stack
          direction={isMobile ? "column" : "row"}
          justifyContent="space-between"
          alignItems={isMobile ? "flex-start" : "center"}
          spacing={2}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={emailAlso}
                onChange={(e) => setEmailAlso(e.target.checked)}
              />
            }
            label="Also send as email notification"
          />

          <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small">
              Clear
            </Button>
            <Button
              variant="contained"
              size="small"
              endIcon={<SendIcon />}
              onClick={handleSend}
              sx={{
                backgroundColor: "#0C2548",
                "&:hover": { backgroundColor: "#08182F" },
              }}
            >
              Send Message
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {/* ================= HISTORY ================= */}
      <Typography fontWeight={600} sx={{ mb: 1 }}>
        Message History
      </Typography>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          border: "1px solid #E5E7EB",
          overflow: "hidden",
        }}
      >
        {mockHistory.map((m) => (
          <Box key={m.id} sx={{ p: 2 }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography fontWeight={600}>{m.subject}</Typography>
                  <Chip label={m.recipients} size="small" />
                  <Chip label={m.type} size="small" color="info" />
                </Stack>

                <Typography variant="body2" sx={{ mt: 0.5 }}>
                  {m.message || "—"}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Sent: {m.date}
                </Typography>
              </Box>

              <IconButton 
                  size="small"
                  sx={{ color: "#0C2548" }}
              >
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Divider sx={{ mt: 2 }} />
          </Box>
        ))}
      </Paper>
    </Box>
  );
}
