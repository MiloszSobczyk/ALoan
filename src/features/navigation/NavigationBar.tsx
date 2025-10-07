import { AppBar, Avatar, Button, ListItemIcon, MenuItem, Toolbar, Typography } from "@mui/material";
import { useUser, useUserUpdate } from "../../context/UserContext";
import UserMenu from "./UserMenu";
import { Link } from "react-router";
import { AdminPanelSettings, Approval } from "@mui/icons-material";
import bobAvatar from "../../assets/bobAvatar.png";
import adminAvatar from "../../assets/adminAvatar.png";

interface Props {
  openLogin: () => void;
}

export default function NavigationBar({ openLogin }: Props) {
  const user = useUser();
  const userUpdate = useUserUpdate();

  function userDropdown() {
    switch (user.role) {
      case "None":
        return (
          <Button color="inherit" onClick={openLogin}>
            Login
          </Button>
        );
      case "Admin":
        return (
          <UserMenu
            user={user}
            onLogout={() => userUpdate("None")}
            avatar={<Avatar src={adminAvatar} alt="Admin" />}
          >
            <MenuItem component={Link} to="/admin">
              <ListItemIcon>
                <AdminPanelSettings fontSize="small" />
              </ListItemIcon>
              Admin Panel
            </MenuItem>
            <MenuItem component={Link} to="/approval">
              <ListItemIcon>
                <Approval fontSize="small" />
              </ListItemIcon>
              Approve offers
            </MenuItem>
          </UserMenu>
        );
      case "Bob":
        return (
          <UserMenu
            user={user}
            onLogout={() => userUpdate("None")}
            avatar={<Avatar src={bobAvatar}></Avatar>}
          />
        );
    }
  }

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
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: "none",
            color: "inherit",
            cursor: "pointer",
          }}
        >
          Loan Hub
        </Typography>
        <Button color="inherit" component={Link} to="/search">
          Search
        </Button>
        {userDropdown()}
      </Toolbar>
    </AppBar>
  );
}
