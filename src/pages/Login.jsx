import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../features/auth/authSlice";
import {
  Card, CardContent, TextField, Button, Typography, Alert, Box,
} from "@mui/material";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user, token } = useSelector((s) => s.auth);

  useEffect(() => {
    if (token && user) navigate("/dashboard");
  }, [token, user, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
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
      <Card sx={{ width: 400, borderRadius: 4, boxShadow: 6 }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: "bold", color: "#FFA726" }}>
            🔐 Login
          </Typography>
          <Typography variant="subtitle1" align="center" gutterBottom color="text.secondary">
            Welcome back! Please login to continue
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Email" name="email" type="email"
              value={form.email} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Password" name="password" type="password"
              value={form.password} onChange={handleChange} margin="normal" required />

            <Button type="submit" fullWidth variant="contained" size="large"
              sx={{ mt: 3, py: 1.5, borderRadius: 3, background: "linear-gradient(90deg, #FFA726, #FFB74D)" }}
              disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>

            <Button fullWidth variant="text" sx={{ mt: 2, color: "#FFA726" }}
              onClick={() => navigate("/signup")} disabled={loading}>
              Don’t have an account? Signup
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
