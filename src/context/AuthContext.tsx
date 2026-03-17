import { createContext, useContext, useEffect, useMemo, useState } from "react";
import db from "../services/db.json";

export interface User {
    id: string;
    username: string | null;
    password: string | null;
    role?: string;
    permissions: string[] | null;
}

interface AuthContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    login: (username: string, password: string) => Promise<{ success: boolean; message: string }>;
    logout: () => void;
    hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const LOCALSTORAGE_USER_KEY = "authUser";
const LOCALSTORAGE_PRODUCTS_KEY = "productList";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem(LOCALSTORAGE_USER_KEY);

        if (savedUser) {
            try {
                const parsedUser = JSON.parse(savedUser) as User;
                setUser(parsedUser);
            } catch {
                localStorage.removeItem(LOCALSTORAGE_USER_KEY);
            }
        }
    }, []);

    useEffect(() => {
        if (user) {
            localStorage.setItem(LOCALSTORAGE_USER_KEY, JSON.stringify(user));
        } else {
            localStorage.removeItem(LOCALSTORAGE_USER_KEY);
        }
    }, [user]);

    const login = async (username: string, password: string) => {
        const foundUser = db.users.find(
            (u: User) => u.username === username && u.password === password
        );

        if (!foundUser) {
            return { success: false, message: "Username or password is incorrect" };
        }

        setUser(foundUser);

        return { success: true, message: "Login successful" };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(LOCALSTORAGE_USER_KEY);
    };

    const hasPermission = (permission: string) => {
        const normalized = permission.replace(/s$/, "");
        return (
            user?.permissions?.some((p) => p === permission || p === normalized || p === `${normalized}_product` || p === `${normalized}_products`) ||
            false
        );
    };

    const value = useMemo(
        () => ({ user, setUser, login, logout, hasPermission }),
        [user]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};