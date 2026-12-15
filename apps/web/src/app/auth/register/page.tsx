import RegisterForm from "@/app/auth/register/form";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";
import env from "@/config/env";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Get Started and Create an Account",
    description: "Join NexNotes to start managing your notes and tasks.",
    openGraph: {
        title: "Get started by creating an account on NexNotes today.",
        description:
            "Set up your free NexNotes workspace today and manage your notes with ease on the go. We provide a safe platform to manage your notes with ease from anywhere.",
        url: `${env.Frontend_URL}/auth/register`,
        siteName: "NexNotes",
        images: [
            {
                url: "/images/Register_Page.png",
                height: 1200,
                width: 630,
            },
        ],
        type: "website",
    },
};

const RegisterPage = () => {
    return (
        <div className="flex overflow-auto justify-center items-center w-full min-h-dvh h-auto py-btn-4xl">
            <div className="fixed py-btn-sm w-full left-0 top-0 flex justify-center items-center z-0">
                <ThemeSwitcher></ThemeSwitcher>
            </div>
            <RegisterForm></RegisterForm>
        </div>
    );
};

export default RegisterPage;
