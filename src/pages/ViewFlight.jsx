import React from "react";
import { Box, Typography, Paper, Button, Grid } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

export default function ViewFlight() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedAirport = location.state?.airport;

  const flights = [
    { airline: "Air India", price: 4500 },
    { airline: "IndiGo", price: 3900 },
    { airline: "SpiceJet", price: 4200 },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" mb={2}>
        Flights from {selectedAirport?.name}
      </Typography>

      <Grid container spacing={3}>
        {flights.map((flight, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">{flight.airline}</Typography>
              <Typography>Price: ₹{flight.price}</Typography>

              <Button
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() =>
                  navigate("/book", {
                    state: { flight, airport: selectedAirport },
                  })
                }
              >
                Book Now
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}