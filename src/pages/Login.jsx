import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = React.useState({
    useremail: '',
    userpassword: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:2012/auth/login", form)

      if (res.data.success) {
        localStorage.setItem("token", res.data.token)
        navigate("/home")
      } else {
        alert(res.data.message)
      }
    } catch (error) {
      console.log(error)
      alert("Login failed")
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url(https://images.pexels.com/photos/3914711/pexels-photo-3914711.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Glass Card */}
      <Box
        sx={{
          width: 360,
          p: 4,
          borderRadius: "20px",
          backdropFilter: "blur(15px)",
          background: "rgba(255, 255, 255, 0.15)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography
          variant="h5"
          textAlign="center"
          sx={{ color: "#fff", fontWeight: 600 }}
        >
          Welcome Back
        </Typography>

        <TextField
          label="Email"
          name="useremail"
          value={form.useremail}
          onChange={handleChange}
          fullWidth
          variant="outlined"
          sx={{
            input: { color: "#fff" },
            label: { color: "#eee" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "rgba(255,255,255,0.4)",
              },
              "&:hover fieldset": {
                borderColor: "#fff",
              },
            },
          }}
        />

        <TextField
          label="Password"
          name="userpassword"
          type="password"
          value={form.userpassword}
          onChange={handleChange}
          fullWidth
          variant="outlined"
          sx={{
            input: { color: "#fff" },
            label: { color: "#eee" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "rgba(255,255,255,0.4)",
              },
              "&:hover fieldset": {
                borderColor: "#fff",
              },
            },
          }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          sx={{
            mt: 1,
            borderRadius: "12px",
            fontWeight: "bold",
            textTransform: "none",
            background: "linear-gradient(135deg, #0052D4, #4364F7, #6FB1FC)",
            boxShadow: "0 4px 15px rgba(0, 82, 212, 0.4)",
            "&:hover": {
              background: "linear-gradient(135deg, #6FB1FC, #4364F7, #0052D4)",
            },
          }}
        >
          Login
        </Button>
      </Box>
    </Box>
  )
}