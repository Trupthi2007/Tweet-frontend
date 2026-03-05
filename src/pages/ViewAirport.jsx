import React from "react";
import { Box, Typography, Paper, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ViewAirport() {
  const navigate = useNavigate();

  const airports = [
    { name: "Delhi Airport", code: "DEL" },
    { name: "Mumbai Airport", code: "BOM" },
    { name: "Bangalore Airport", code: "BLR" },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" mb={3}>
        Select Airport
      </Typography>

      <Grid container spacing={3}>
        {airports.map((airport, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">{airport.name}</Typography>
              <Typography>Code: {airport.code}</Typography>

              <Button
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() =>
                  navigate("/flights", { state: { airport } })
                }
              >
                Select
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}