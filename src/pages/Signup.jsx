import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signup } from "../features/auth/authSlice";
import {
  Card, CardContent, TextField, Button, Typography, Alert, MenuItem, Box,
} from "@mui/material";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "", phone: "", address: "", email: "",
    pincode: "", city: "", password: "", role: "admin",
  });
  const [success, setSuccess] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    const action = await dispatch(signup(form));
    if (signup.fulfilled.match(action)) {
      setSuccess("🎉 Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #FFD54F, #FFA726)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Card sx={{ width: 450, borderRadius: 4, boxShadow: 6 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: "bold", color: "#FFA726" }}>
            ✨ Create Account
          </Typography>
          <Typography variant="subtitle1" align="center" gutterBottom color="text.secondary">
            Join us and explore the dashboard
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Phone" name="phone" value={form.phone} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Address" name="address" value={form.address} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Email" name="email" type="email" value={form.email} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Pincode" name="pincode" value={form.pincode} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="City" name="city" value={form.city} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Password" name="password" type="password" value={form.password} onChange={handleChange} margin="normal" required />

            <TextField select fullWidth label="Role" name="role" value={form.role} onChange={handleChange} margin="normal">
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="user">User</MenuItem>
            </TextField>

            <Button type="submit" fullWidth variant="contained" size="large"
              sx={{ mt: 3, py: 1.5, borderRadius: 3, background: "linear-gradient(90deg, #FFA726, #FFB74D)" }}
              disabled={loading}>
              {loading ? "Signing up..." : "Sign Up"}
            </Button>

            <Button fullWidth variant="text" sx={{ mt: 2, color: "#FFA726" }}
              onClick={() => navigate("/login")} disabled={loading}>
              Already have an account? Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
