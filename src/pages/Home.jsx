import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  TextField,
  Paper
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate("/airports");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      {/* ✅ Navbar */}
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          
          {/* Logo */}
          <Typography
            variant="h6"
            sx={{ cursor: "pointer", fontWeight: "bold" }}
            onClick={() => navigate("/home")}
          >
            ✈ SkyBook
          </Typography>

          {/* Menu */}
          <Box>
            <Button color="inherit" onClick={() => navigate("/home")}>
              Home
            </Button>
            <Button color="inherit" onClick={() => navigate("/about")}>
              About
            </Button>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>

        </Toolbar>
      </AppBar>

      {/* ✅ Page Content */}
      <Box sx={{ p: 5 }}>
        <Paper sx={{ p: 4, maxWidth: 500, mx: "auto" }}>
          <Typography variant="h5" mb={3}>
            Search Flight
          </Typography>

          <TextField fullWidth label="From" sx={{ mb: 2 }} />
          <TextField fullWidth label="To" sx={{ mb: 2 }} />
          <TextField type="date" fullWidth sx={{ mb: 2 }} />

          <Button variant="contained" fullWidth onClick={handleSearch}>
            Search
          </Button>
        </Paper>
      </Box>
    </>
  );
}