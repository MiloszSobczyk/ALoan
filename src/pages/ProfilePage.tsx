import { Box, Stack, Typography, Avatar, Button, TextField } from "@mui/material";
import { useRef, useState, type ChangeEvent } from "react";
import { useUser } from "../context/UserContext";

export default function ProfilePage() {
  const user = useUser();
  const [email, setEmail] = useState(user.email);
  const [username, setUsername] = useState(user.username);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState(user.avatar || "");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Stack spacing={3} alignItems="center">
        <Typography variant="h5">Profile</Typography>

        <Box
          sx={{
            position: "relative",
            cursor: "pointer",
            "&:hover": { opacity: 0.8 },
          }}
          onClick={handleAvatarClick}
        >
          <Avatar
            src={avatarPreview || undefined}
            sx={{
              width: 100,
              height: 100,
              border: "2px solid #ccc",
            }}
          />
          <input
            ref={fileInputRef}
            type="file"
            hidden
            accept="image/*"
            onChange={handleAvatarChange}
          />
        </Box>

        <TextField
          fullWidth
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          fullWidth
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button variant="contained" color="primary">
          Save
        </Button>
      </Stack>
    </Box>
  );
}
