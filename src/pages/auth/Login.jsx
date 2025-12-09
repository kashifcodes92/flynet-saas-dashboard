// src/pages/Auth/Login.jsx
import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Checkbox,
  FormControlLabel,
  useMediaQuery,
  IconButton,
  InputAdornment
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  // FORM STATE
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // RESPONSIVE BREAKPOINT
  // 🔥 Collapse ONLY below 600px (correct for your UI)
  const isMobile = useMediaQuery("(max-width:600px)");

  const handleSubmit = (e) => {
    e.preventDefault();

    const res = login(email, password);

    if (res.success) {
      navigate("/dashboard");
    } else {
      alert(res.message);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        minHeight: "100vh",

        // 🔥 Only collapse layout on small screens
        flexDirection: isMobile ? "column" : "row",

        overflow: "hidden"
      }}
    >
      {/* LEFT IMAGE AREA */}
      <Box
        sx={{
          flex: 1,
          width: "100%",

          // 🔥 Full height on desktop, small banner on mobile
          height: isMobile ? "220px" : "100vh",

          backgroundImage: "url('/assets/auth/login-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          p: isMobile ? 2 : 0
        }}
      >
        <img
          src="/assets/auth/auth-logo.png"
          alt="Flynet Logo"
          style={{
            width: isMobile ? "45%" : "180px",
            height: "auto"
          }}
        />
      </Box>

      {/* RIGHT FORM AREA */}
      <Box
        sx={{
          flex: 1,
          width: "100%",

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          // 🔥 More padding on desktop
          p: isMobile ? 3 : 6
        }}
      >
        <Paper
          elevation={4}
          sx={{
            width: "100%",
            maxWidth: isMobile ? 360 : 420,
            p: isMobile ? 3 : 4,
            borderRadius: 3
          }}
        >
          <Typography variant="h4" fontWeight={700} textAlign="center" mb={1}>
            Welcome!
          </Typography>

          <Typography
            variant="body2"
            textAlign="center"
            color="text.secondary"
            mb={3}
          >
            Login to your Super admin
          </Typography>

          <form onSubmit={handleSubmit}>
            {/* EMAIL */}
            <TextField
              fullWidth
              label="User name"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2 }}
            />

            {/* PASSWORD WITH EYE ICON */}
            <TextField
              fullWidth
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 2 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <FormControlLabel control={<Checkbox />} label="Remember Me" />

            {/* LOGIN BUTTON */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                py: 1.2,
                textTransform: "none",
                backgroundColor: "#0C2548"
              }}
            >
              Login
            </Button>
          </form>
        </Paper>
      </Box>
    </Box>
  );
}
