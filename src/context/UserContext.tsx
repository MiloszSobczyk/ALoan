import { createContext, useContext, useState, type ReactNode } from "react";

export type UserRole = "None" | "Admin" | "Bob";

export interface User {
  username?: string;
  email?: string;
  role: UserRole;
}

const UserContext = createContext<User>({ role: "None" });
const UserUpdateContext = createContext<((role: UserRole) => void) | null>(null);

interface Props {
  children: ReactNode;
}

export function useUser() {
  return useContext(UserContext);
}

export function useUserUpdate() {
  const userUpdate = useContext(UserUpdateContext);
  if (!userUpdate) {
    throw new Error("useUserUpdate must be used within a Provider");
  }
  return userUpdate;
}

export default function UserProvider({ children }: Props) {
  const [user, setUser] = useState<User>({ role: "None" });

  function changeUser(role: UserRole) {
    switch (role) {
      case "None":
        setUser({ role: role });
        return;
      case "Admin":
        setUser({ username: "Admin", email: "admin@example.com", role: role });
        return;
      case "Bob":
        setUser({ username: "Bob", email: "bob@example.com", role: role });
        return;
    }
  }

  return (
    <UserContext value={user}>
      <UserUpdateContext value={changeUser}>{children}</UserUpdateContext>
    </UserContext>
  );
}
