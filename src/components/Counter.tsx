import { Typography } from "@mui/material";
import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(12000);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Typography variant="h5" align="center" gutterBottom>
      {count.toLocaleString()} people have already found their best loan 🎉
    </Typography>
  );
}
