import { createContext, use, useContext, useState } from "react";

interface User {
    id: string;
    username: string | null;
    password: string | null;
    permissions: string[] | null;
}

interface AuthContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    login: (userData : User) => void;
    logout: () => void;
    hasPermission: (permission: string) => boolean;

}
const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
  const login = (userData: User) => {    
    // Implement login logic here
    setUser(userData)
  }
  const logout = () => {
    setUser(null);
  }
  const hasPermission = (permission: string) => {
  return user?.permissions?.includes(permission) || false;
  }

    return(
        <AuthContext.Provider value = {{ user, setUser, login, logout, hasPermission }}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}