import { AppBar, Avatar, Button, Toolbar, Typography } from "@mui/material";
import { useUser, useUserUpdate } from "../../context/UserContext";
import UserMenu from "./UserMenu";
import BobAvatar from "../../assets/bobAvatar.jpg";
import type { View } from "../../layouts/MainLayout";

interface Props {
  openLogin: () => void;
  setCurrentView: React.Dispatch<React.SetStateAction<View>>;
}

export default function NavigationBar({ openLogin, setCurrentView }: Props) {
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
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => setCurrentView("main")}
        >
          Loan Hub
        </Typography>
        <Button color="inherit" onClick={() => setCurrentView("expandedSearch")}>
          Search
        </Button>
        {userDropdown()}
      </Toolbar>
    </AppBar>
  );
}
