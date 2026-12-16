"use client";

import dynamic from "next/dynamic";

const Toaster = dynamic(
    () => import("react-hot-toast").then((mod) => mod.Toaster),
    { ssr: false },
);

const ToastProvider = () => {
    return (
        <Toaster
            toastOptions={{
                style: {
                    backgroundColor: "var(--surface)",
                    color: "var(--text-primary)",
                    borderRadius: "2rem",
                    boxShadow: "0 0 10px rgba(0,0,0,0.3)",
                },
                success: {
                    iconTheme: {
                        primary: "var(--status-success)",
                        secondary: "",
                    },
                    style: {
                        backgroundColor: "var(--status-success-subtle)",
                    },
                    // className: "bg-status-success-subtle"
                },
                error: {
                    iconTheme: {
                        primary: "var(--status-error)",
                        secondary: "",
                    },
                    style: {
                        backgroundColor: "var(--status-error-subtle)",
                    },
                },
            }}
        ></Toaster>
    );
};

export default ToastProvider;
