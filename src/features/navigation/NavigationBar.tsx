import { AppBar, Avatar, Button, Toolbar, Typography } from "@mui/material";
import { useUser, useUserUpdate } from "../../context/UserContext";
import UserMenu from "./UserMenu";
import BobAvatar from "../../assets/bobAvatar.jpg";
import { Link, NavLink } from "react-router";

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
          <UserMenu user={user} onLogout={() => userUpdate("None")} avatar={<Avatar>A</Avatar>} />
        );
      case "Bob":
        return (
          <UserMenu
            user={user}
            onLogout={() => userUpdate("None")}
            avatar={<Avatar src={BobAvatar}></Avatar>}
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
        <Typography variant="h6" sx={{ flexGrow: 1, cursor: "pointer" }} component={NavLink} to="/">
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
