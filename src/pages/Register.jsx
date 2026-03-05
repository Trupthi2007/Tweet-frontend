import React, { useState } from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    useremail: "",
    userphone: "",
    userpassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/auth/register",
        form
      );

      if (res.data.success) {
        alert("Registered Successfully!");
        navigate("/login"); // redirect to login page
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url(https://images.pexels.com/photos/682406/pexels-photo-682406.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper elevation={6} sx={{ p: 4, width: 350 }}>
        <Typography variant="h5" align="center" mb={3}>
          Register
        </Typography>

        <TextField
          fullWidth
          label="Name"
          name="username"
          margin="normal"
          value={form.username}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Email"
          name="useremail"
          margin="normal"
          value={form.useremail}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Phone"
          name="userphone"
          margin="normal"
          value={form.userphone}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          type="password"
          label="Password"
          name="userpassword"
          margin="normal"
          value={form.userpassword}
          onChange={handleChange}
        />

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleRegister}
        >
          Register
        </Button>

        <Button
          fullWidth
          sx={{ mt: 1 }}
          onClick={() => navigate("/login")}
        >
          Already have account? Login
        </Button>
      </Paper>
    </Box>
  );
}