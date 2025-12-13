// src/pages/Settings.jsx
import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputAdornment,
  Divider,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PinDropIcon from "@mui/icons-material/PinDrop";
import PublicIcon from "@mui/icons-material/Public";
import NumbersIcon from "@mui/icons-material/Numbers";

export default function Settings() {
  const [tab, setTab] = useState("super-admin");

  const [gateways, setGateways] = useState([
    { id: 1, name: "Stripe", publicKey: "pk_test_123", secretKey: "sk_test_456" },
    { id: 2, name: "PayPal", clientId: "paypal_client_111", secretKey: "paypal_secret_222" },
  ]);

  const [editingGateway, setEditingGateway] = useState(null);

  // TEMP SAVE HANDLERS
  const handleSaveSuperAdmin = () => alert("Super Admin Settings saved!");
  const handleSaveEmail = () => alert("Email SMTP Settings saved!");
  const handleSavePayment = () => alert("Payment Settings saved!");

  return (
    <Box sx={{ p: 2, height: "100%", overflowY: "auto" }}>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
        Super Admin Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Edit settings
      </Typography>

      <Paper
        elevation={0}
        sx={{
          display: "flex",
          borderRadius: 2,
          border: "1px solid #E8EDF2",
          minHeight: "80vh",
        }}
      >
        {/* LEFT TABS */}
        <Box
          sx={{
            width: 200,
            borderRight: "1px solid #E8EDF2",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {[
            { id: "super-admin", label: "Super Admin Settings" },
            { id: "email", label: "Email/SMTP Settings" },
            { id: "payment", label: "Payment Gateway" },
          ].map((item) => (
            <Button
              key={item.id}
              fullWidth
              onClick={() => setTab(item.id)}
              sx={{
                justifyContent: "flex-start",
                textTransform: "none",
                fontWeight: 600,
                p: 2,
                borderRadius: 0,
                backgroundColor: tab === item.id ? "#0C2548" : "transparent",
                color: tab === item.id ? "#fff" : "#000",
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        {/* RIGHT CONTENT */}
        <Box sx={{ flexGrow: 1, p: 3 }}>
          {/* SUPER ADMIN TAB */}
          {tab === "super-admin" && (
            <Box>
              <Stack spacing={3}>
                <Stack direction="row" spacing={3}>
                  <TextField
                    label="Business Name"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <BusinessIcon />
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    label="Email"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <Stack direction="row" spacing={3}>
                  <TextField
                    label="Landmark"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOnIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    label="Zip Code"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PinDropIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    label="State"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PublicIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <Stack direction="row" spacing={3}>
                  <TextField
                    label="City"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOnIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    label="Country"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PublicIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    label="Min days for subscription expiry alert"
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <NumbersIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <FormControlLabel
                  control={<Checkbox />}
                  label="Enable business based username"
                />

                {/* SAVE BUTTON */}
                <Button
                  variant="contained"
                  sx={{ mt: 3, backgroundColor: "#0C2548", width: 150 }}
                  onClick={handleSaveSuperAdmin}
                >
                  Save Settings
                </Button>
              </Stack>
            </Box>
          )}

          {/* EMAIL TAB */}
          {tab === "email" && (
            <Box>
              <Stack spacing={3}>
                <Stack direction="row" spacing={3}>
                  <FormControl fullWidth>
                    <Typography variant="caption">Mail Driver</Typography>
                    <Select defaultValue="smtp" size="small">
                      <MenuItem value="smtp">SMTP</MenuItem>
                      {/* <MenuItem value="sendgrid">SendGrid</MenuItem> */}
                    </Select>
                  </FormControl>

                  <TextField label="Host" fullWidth />
                  <TextField label="Port" fullWidth />
                </Stack>

                <Stack direction="row" spacing={3}>
                  <TextField label="Username" fullWidth />
                  <TextField label="Password" fullWidth />
                  <TextField label="Encryption (tls / ssl)" fullWidth />
                </Stack>

                <Stack direction="row" spacing={3}>
                  <TextField label="From Address" fullWidth />
                  <TextField label="From Name" fullWidth />
                </Stack>

                <FormControlLabel control={<Checkbox />} label="Enable new business registration email" />
                <FormControlLabel control={<Checkbox />} label="Enable new subscription email" />

                <Divider />

                <FormControlLabel control={<Checkbox />} label="Enable welcome email to new business" />

                <Typography variant="subtitle2">Welcome Email Template:</Typography>
                <Typography variant="body2" color="text.secondary">
                  Available Tags: {"{business_name}, {owner_name}"}
                </Typography>

                <TextField label="Welcome email subject" fullWidth />

                {/* SAVE BUTTON */}
                <Button
                  variant="contained"
                  sx={{ mt: 3, backgroundColor: "#0C2548", width: 150 }}
                  onClick={handleSaveEmail}
                >
                  Save Settings
                </Button>
              </Stack>
            </Box>
          )}

          {/* PAYMENT TAB */}
          {tab === "payment" && (
            <Box>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>Payment Gateways</Typography>

                <Button
                  variant="contained"
                  sx={{ backgroundColor: "#0C2548", textTransform: "none" }}
                  onClick={() =>
                    setEditingGateway({ name: "", publicKey: "", clientId: "", secretKey: "" })
                  }
                >
                  + Add Gateway
                </Button>
              </Stack>

              {/* LIST */}
              <Stack spacing={2} sx={{ mb: 4 }}>
                {gateways.map((gw) => (
                  <Paper
                    key={gw.id}
                    sx={{ p: 2, borderRadius: 2, border: "1px solid #E2E8F0" }}
                  >
                    <Stack direction="row" justifyContent="space-between">
                      <Stack>
                        <Typography fontWeight={700}>{gw.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {gw.publicKey || gw.clientId ? "Configured" : "Not Configured"}
                        </Typography>
                      </Stack>

                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => setEditingGateway(gw)}
                      >
                        Edit
                      </Button>
                    </Stack>
                  </Paper>
                ))}
              </Stack>

              {/* EDIT / ADD FORM */}
              {editingGateway && (
                <Paper sx={{ p: 3, borderRadius: 2, border: "1px solid #E2E8F0" }}>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                    {editingGateway?.id ? `Update ${editingGateway.name}` : "Add Payment Gateway"}
                  </Typography>

                  <Stack spacing={3}>
                    <TextField
                      label="Gateway Name"
                      fullWidth
                      value={editingGateway.name}
                      onChange={(e) =>
                        setEditingGateway({ ...editingGateway, name: e.target.value })
                      }
                    />

                    <TextField
                      label="Public / Client Key"
                      fullWidth
                      value={editingGateway.publicKey || editingGateway.clientId || ""}
                      onChange={(e) =>
                        setEditingGateway({
                          ...editingGateway,
                          publicKey: e.target.value,
                          clientId: e.target.value,
                        })
                      }
                    />

                    <TextField
                      label="Secret Key"
                      fullWidth
                      value={editingGateway.secretKey}
                      onChange={(e) =>
                        setEditingGateway({
                          ...editingGateway,
                          secretKey: e.target.value,
                        })
                      }
                    />

                    <Button
                      variant="contained"
                      sx={{ backgroundColor: "#0C2548", width: 150 }}
                      onClick={() => {
                        if (editingGateway.id) {
                          setGateways((prev) =>
                            prev.map((g) => (g.id === editingGateway.id ? editingGateway : g))
                          );
                        } else {
                          setGateways((prev) => [
                            ...prev,
                            { ...editingGateway, id: prev.length + 1 },
                          ]);
                        }
                        setEditingGateway(null);
                      }}
                    >
                      {editingGateway.id ? "Update" : "Add Gateway"}
                    </Button>
                  </Stack>
                </Paper>
              )}

              {/* GLOBAL SAVE BUTTON */}
              <Button
                variant="contained"
                sx={{ mt: 4, backgroundColor: "#0C2548", width: 150 }}
                onClick={handleSavePayment}
              >
                Save Settings
              </Button>
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  );
}
