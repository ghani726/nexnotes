import LoginForm from "@/app/auth/login/form";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";
import env from "@/config/env";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In",
    description: "Sign in to access and manage your notes and tasks.",
    openGraph: {
        title: "Sign in on NexNotes",
        description: "Sign in to your NexNotes workspace.",
        url: `${env.Frontend_URL}/auth/login`,
        siteName: "NexNotes",
        images: [
            {
                url: "/apps/web/public/images/Login_Page.png",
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
            <LoginForm></LoginForm>
        </div>
    );
};

export default LoginPage;
