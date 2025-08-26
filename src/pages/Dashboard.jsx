import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AdminDashboard from "./AdminDashboard";
import { fetchAllUsers } from "../features/users/usersSlice";
import {
  Box,
  CircularProgress,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";

function DownloadPage() {
  return (
    <Box sx={{
      minHeight: "70vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center", p: 4
    }}>
      <Card sx={{ p: 4, borderRadius: 3, boxShadow: 3, maxWidth: 500 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom color="primary" fontWeight="bold">
            📲 Download Our App
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Please download the mobile app to continue using our services.
          </Typography>
          <Button
            variant="contained" size="large"
            sx={{ mt: 3, borderRadius: 3, px: 4,
              background: "linear-gradient(90deg, #FFA726, #FFB74D)" }}
            href="https://play.google.com/store" target="_blank"
          >
            Download App
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { list: users, loading } = useSelector((s) => s.users);

  useEffect(() => {
    if (user?.role === "admin") {
      dispatch(fetchAllUsers());
    }
  }, [dispatch, user?.role]);

  if (user?.role === "admin") {
    if (loading) {
      return (
        <Box sx={{ minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <CircularProgress color="primary" />
        </Box>
      );
    }
    return <AdminDashboard users={users} />;
  }

  if (user?.role === "user") return <DownloadPage />;

  return (
    <Typography variant="h6" color="error" align="center" sx={{ mt: 10, fontWeight: "bold" }}>
      ❌ Unauthorized. Please log in again.
    </Typography>
  );
}
