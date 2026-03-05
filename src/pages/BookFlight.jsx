import React from "react";
import { Box, Typography, Paper, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

export default function BookFlight() {
  const location = useLocation();
  const navigate = useNavigate();

  const { flight, airport } = location.state || {};

  return (
    <Box sx={{ p: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" mb={2}>
          Confirm Booking
        </Typography>

        <Typography>Airport: {airport?.name}</Typography>
        <Typography>Flight: {flight?.airline}</Typography>
        <Typography>Price: ₹{flight?.price}</Typography>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => {
            alert("Flight Booked Successfully!");
            navigate("/home");
          }}
        >
          Confirm
        </Button>
      </Paper>
    </Box>
  );
}