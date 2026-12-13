"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { IUser } from "@packages/types/auth";
import useAuthStore from "@/stores/useAuthStore";

interface AuthProviderProps {
    children: ReactNode;
    user: IUser;
}

const AuthProvider = ({ children, user }: AuthProviderProps) => {
    const setUser = useAuthStore((state) => state.setUser);

    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        // Initialize Zustand.
        setUser(user);

        setInitialized(true); // eslint-disable-line
    }, [user, setUser]);

    if (!initialized) return null;

    return <>{children}</>;
};

export default AuthProvider;
