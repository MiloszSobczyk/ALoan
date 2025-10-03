import { Logout } from "@mui/icons-material";
import { MenuItem, Box, Button, Avatar, Menu, ListItemIcon } from "@mui/material";
import { type ReactElement, useState } from "react";
import type { User } from "../../context/UserContext";

interface UserMenuProps {
  user: User;
  onLogout: () => void;
  children?: ReactElement<typeof MenuItem> | ReactElement<typeof MenuItem>[];
}

export default function UserMenu({ user, onLogout, children }: UserMenuProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box>
      <Button
        color="inherit"
        onClick={handleClick}
        sx={{ ml: 2 }}
        startIcon={<Avatar>{user.role[0]}</Avatar>}
      >
        {user.username}
      </Button>

      <Menu
        anchorEl={anchorEl}
        id="user-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {children}
        <MenuItem onClick={onLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
}
