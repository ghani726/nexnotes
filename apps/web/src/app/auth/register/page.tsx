import RegisterForm from "@/app/auth/register/form";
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

const RegisterPage = () => <RegisterForm></RegisterForm>;

export default RegisterPage;
