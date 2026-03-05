import React from "react";
import { AppBar, Toolbar, Typography, Button, Box, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  const handleLogout = () => {
  localStorage.removeItem("user");
  navigate("/");   // 👈 Goes to Register page
};

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">✈ SkyBook</Typography>

          <Box>
            <Button color="inherit" onClick={() => navigate("/home")}>
              Flight Booking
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

      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1488646953014-85cb44e25828)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Paper elevation={6} sx={{ p: 4, width: 700 }}>
  <Typography variant="h4" gutterBottom>
    About SkyBook Flight Booking
  </Typography>

  <Typography paragraph>
    SkyBook is a modern online flight booking platform designed to make air
    travel simple, fast, and affordable. Our system allows users to search,
    compare, and book flights across multiple airlines in just a few clicks.
  </Typography>

  <Typography paragraph>
    With real-time flight availability, secure payment integration, and
    transparent pricing, we ensure a smooth booking experience. Whether
    you're traveling for business or vacation, SkyBook helps you find
    the best flights at competitive prices.
  </Typography>

  <Typography paragraph>
    ✈ Features of SkyBook:
  </Typography>

  <Typography component="ul">
    <li>Search flights by departure, destination, and date</li>
    <li>Compare airline prices instantly</li>
    <li>Secure login and user account management</li>
    <li>Easy cancellation and booking management</li>
    <li>Fast and responsive user interface</li>
  </Typography>

  <Typography paragraph>
    Our mission is to simplify air travel booking while providing
    reliability, affordability, and convenience to every traveler.
  </Typography>
</Paper>
      </Box>
    </>
  );
}