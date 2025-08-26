import { Container, Typography, Card, CardContent } from "@mui/material";

export default function Settings() {
  return (
    <Container sx={{ mt: 4 }}>
      <Card elevation={3} sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom color="primary">⚙️ Settings</Typography>
          <Typography variant="body1" color="text.secondary">
            Here you can configure your preferences and account settings.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
