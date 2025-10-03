import { AppBar, Button, Toolbar, Typography } from "@mui/material";

export default function NavigationBar({ openLogin }: { openLogin: () => void }) {
  return (
    <AppBar
      position="static"
      sx={{
        background: "rgba(25, 118, 210, 0.9)",
        zIndex: 1,
        boxShadow: "none",
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Loan Hub
        </Typography>
        <Button color="inherit">Search</Button>
        <Button color="inherit" onClick={openLogin}>
          Login
        </Button>
      </Toolbar>
    </AppBar>
  );
}
