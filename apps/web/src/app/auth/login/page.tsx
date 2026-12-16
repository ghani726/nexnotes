import LoginForm from "@/app/auth/login/form";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";
import env from "@/config/env";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Sign In to your NexNotes account and explore your workspace.",
    description: "Sign in to access and manage your notes and tasks.",
    openGraph: {
        title: "Sign in to NexNotes account and explore your workspace.",
        description:
            "Sign in to your NexNotes workspace and start managing your Notes and Tasks efficiently and share your notes with others easily. Access your workspace from anywhere in the world safely and securely with ease.",
        url: `${env.Frontend_URL}/auth/login`,
        siteName: "NexNotes",
        images: [
            {
                url: "/images/Login_Page.png",
                height: 1200,
                width: 630,
            },
        ],
        type: "website",
    },
};

const LoginPage = () => {
    return (
        <div className="flex overflow-auto justify-center items-center w-full min-h-dvh h-auto py-btn-4xl">
            <div className="fixed py-btn-sm w-full left-0 top-0 flex justify-center items-center z-0">
                <ThemeSwitcher></ThemeSwitcher>
            </div>
            <Suspense fallback={<div></div>}>
                <LoginForm></LoginForm>
            </Suspense>
        </div>
    );
};

export default LoginPage;
