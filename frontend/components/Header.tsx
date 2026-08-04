import { AppBar, Toolbar, Typography, Button } from "@mui/material";

export function Header() {
  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "#333333",
        color: "#fff",
        padding: "4px 20px",
      }}
    >
      <Toolbar>
        <Typography
          variant="h1"
          component="h1"
          sx={{ flexGrow: 1, fontSize: "1.5rem", fontWeight: "bold" }}
        >
          TOdo - App
        </Typography>

        <Button color="inherit">Buscar</Button>

        <Button color="inherit">Tarefas</Button>

        <Button color="inherit">Login</Button>
      </Toolbar>
    </AppBar>
  );
}
