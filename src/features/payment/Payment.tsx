import { Container, Typography, Paper, Box, Alert } from "@mui/material";
import ConstructionIcon from "@mui/icons-material/Construction";

export default function Payment() {
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          入金業務
        </Typography>
        <Typography variant="body1" color="text.secondary">
          入金に関する業務を管理します
        </Typography>
      </Box>

      <Paper sx={{ p: 4, textAlign: "center" }}>
        <ConstructionIcon
          sx={{
            fontSize: 80,
            color: "grey.400",
            mb: 2,
          }}
        />
        <Alert severity="info" sx={{ maxWidth: 400, mx: "auto" }}>
          入金業務機能は現在開発中です
        </Alert>
      </Paper>
    </Container>
  );
}
