import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
        gap: 3,
      }}
    >
      <Typography variant="h1" color="primary" fontWeight={700}>
        404
      </Typography>
      <Typography variant="h5" color="text.secondary">
        Oops! The page you’re looking for doesn’t exist.
      </Typography>

      <Box>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{ mt: 2, px: 4, borderRadius: 2 }}
          onClick={() => navigate("/")}
        >
          Go Home
        </Button>
      </Box>
    </Container>
  );
}
