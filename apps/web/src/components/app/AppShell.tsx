"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { IUser } from "@packages/types";
import useDataStore from "@/stores/useDataStore";
import Sidebar from "@/components/app/navigation/Sidebar";
import Navbar from "@/components/app/navigation/Navbar";

const AppShell = ({ children, user }: { children: ReactNode; user: IUser }) => {
    // 1. States
    const setUser = useDataStore((state) => state.setUser);
    const [initialized, setInitialized] = useState(false);
    const [hide, setHide] = useState(true);

    // 2. Set user in zustand as the user updates
    useEffect(() => {
        setUser(user);
        setInitialized(true); // eslint-disable-line
    }, [user, setUser]);

    // 3. If the component was not rendered yet, return null.
    if (!initialized) return null;

    // 4. Render the children
    return (
        <>
            <Sidebar hide={hide} setHide={setHide}></Sidebar>
            {/* Main Content */}
            <main className="flex-1 min-h-0 h-dvh w-full overflow-y-auto">
                <div
                    className={`animate-main w-full mx-auto lg:max-w-7/10 p-md md:p-lg ${hide ? "md:pl-22" : "md:pl-44"} pb-20`}
                >
                    {children}
                </div>
            </main>
            <Navbar></Navbar>
        </>
    );
};

export default AppShell;
