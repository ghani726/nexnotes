import LoginForm from "@/app/auth/login/form";
import env from "@/config/env";
import { Metadata } from "next";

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

const LoginPage = () => <LoginForm></LoginForm>;

export default LoginPage;
