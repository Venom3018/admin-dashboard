import {
  Container, Typography, Card, CardContent, Chip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
} from "@mui/material";

export default function AdminDashboard({ users }) {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Container sx={{ mt: 4 }}>
      {/* Header Card with Gradient Background */}
      <Card
        elevation={4}
        sx={{
          mb: 4,
          borderRadius: 3,
          background: "linear-gradient(90deg, #FFA726, #FFB74D)", // 🔥 orange gradient
          color: "white",
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#fff" }}
          >
            👋 Welcome Admin, {user?.fullName}
          </Typography>
          <Typography variant="subtitle1" sx={{ color: "#fffde7" }}>
            Here is the list of all registered users
          </Typography>
        </CardContent>
      </Card>

      {/* Users Table */}
      <TableContainer
        component={Paper}
        elevation={3}
        sx={{ borderRadius: 3, maxHeight: 400, overflow: "auto" }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {["#", "Name", "Email", "Phone", "City", "Role"].map((header) => (
                <TableCell
                  key={header}
                  sx={{
                    backgroundColor: "#FFA726", // 🔥 themed orange header
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {users.length > 0 ? (
              users.map((u, index) => (
                <TableRow key={u._id} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <Typography fontWeight="bold">{u.fullName}</Typography>
                  </TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.phone}</TableCell>
                  <TableCell>{u.city}</TableCell>
                  <TableCell>
                    <Chip
                      label={u.role}
                      color={u.role === "admin" ? "error" : "success"}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Typography color="text.secondary">
                    No users found
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
