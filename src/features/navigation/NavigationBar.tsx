import { AppBar, Avatar, Button, Toolbar, Typography } from "@mui/material";
import { useUser, useUserUpdate } from "../../context/UserContext";
import UserMenu from "./UserMenu";
import BobAvatar from "../../assets/bobAvatar.jpg";

export default function NavigationBar({ openLogin }: { openLogin: () => void }) {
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
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Loan Hub
        </Typography>
        <Button color="inherit">Search</Button>
        {userDropdown()}
      </Toolbar>
    </AppBar>
  );
}
