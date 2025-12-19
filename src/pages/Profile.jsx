import React from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Divider,
  Avatar,
  Stack,
} from "@mui/material";

export default function Profile() {
  return (
    <Box sx={{ px: { xs: 1, sm: 2 }, pb: 4 }}>
      {/* PAGE TITLE */}
      <Typography
        sx={{
          fontSize: { xs: 18, sm: 22 },
          fontWeight: 700,
          color: "#0C2548",
          mb: 3,
        }}
      >
        My Profile
      </Typography>

      {/* CHANGE PASSWORD */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 3 },
          borderRadius: 2,
          border: "1px solid #E5E7EB",
          mb: 3,
        }}
      >
        <Typography fontWeight={600} sx={{ mb: 2 }}>
          Change Password
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              size="small"
              fullWidth
              label="Current Password"
              type="password"
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              size="small"
              fullWidth
              label="New Password"
              type="password"
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              size="small"
              fullWidth
              label="Confirm New Password"
              type="password"
            />
          </Grid>

          <Grid item xs={12} textAlign="right">
            <Button
              variant="contained"
              sx={{
                mt: 1,
                backgroundColor: "#0C2548",
                textTransform: "none",
                borderRadius: 2,
                px: 4,
              }}
            >
              Update Password
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* PROFILE SECTION */}
      <Grid container spacing={3}>
        {/* PROFILE DETAILS */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 2,
              border: "1px solid #E5E7EB",
              height: "100%",
            }}
          >
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Profile Information
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <TextField
                  size="small"
                  fullWidth
                  label="Prefix"
                  defaultValue="Mr."
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  size="small"
                  fullWidth
                  label="First Name"
                  defaultValue="Super"
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <TextField
                  size="small"
                  fullWidth
                  label="Last Name"
                  defaultValue="Admin"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  size="small"
                  fullWidth
                  label="Email"
                  defaultValue="superadmin@example.com"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  size="small"
                  fullWidth
                  label="Preferred Language"
                  defaultValue="English"
                />
              </Grid>

              <Grid item xs={12} textAlign="right">
                <Button
                  variant="contained"
                  sx={{
                    mt: 1,
                    backgroundColor: "#0C2548",
                    textTransform: "none",
                    borderRadius: 2,
                    px: 4,
                  }}
                >
                  Save Changes
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* PROFILE PHOTO */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 2,
              border: "1px solid #E5E7EB",
              height: "100%",
            }}
          >
            <Typography fontWeight={600} sx={{ mb: 2 }}>
              Profile Photo
            </Typography>

            <Stack spacing={2} alignItems="center">
              <Avatar
                sx={{
                  width: 96,
                  height: 96,
                  bgcolor: "#E5E7EB",
                  fontSize: 32,
                  color: "#0C2548",
                }}
              >
                SA
              </Avatar>

              <Typography variant="body2" color="text.secondary">
                JPG or PNG, max size 5MB
              </Typography>

              <Button
                variant="outlined"
                component="label"
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                }}
              >
                Upload Photo
                <input hidden type="file" accept="image/*" />
              </Button>

              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#0C2548",
                  textTransform: "none",
                  borderRadius: 2,
                  width: "100%",
                }}
              >
                Update Photo
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
