import { Box, CircularProgress, Typography, Paper } from "@mui/material";
import logo from "../assets/logo.jpg";

export default function SplashScreen() {
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #FFD54F, #FFA726)",
        zIndex: 1300,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 4,
          textAlign: "center",
          background: "transparent",
          color: "white",
        }}
      >
        <img
          src={logo}
          alt="App Logo"
          style={{ width: "120px", marginBottom: "20px" }}
        />
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 2, color: "#fff8e1" }}
        >
          Welcome
        </Typography>
        <Typography sx={{ mb: 3, opacity: 0.9, color: "#fffde7" }}>
          Initializing dashboard…
        </Typography>
        <CircularProgress sx={{ color: "#fffde7" }} />
      </Paper>
    </Box>
  );
}
