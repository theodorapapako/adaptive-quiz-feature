import { AppBar, Toolbar, Typography } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

function Header() {
  return (
    <AppBar position="sticky" color="inherit" elevation={1}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 400, letterSpacing: 0.5 }}> Quantum E-Learning Platform</Typography>
        <AccountCircleIcon fontSize="large" color="action" />
      </Toolbar>
    </AppBar>
  );
}

export default Header;
