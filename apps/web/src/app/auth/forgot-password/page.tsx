import ForgotPasswordForm from "@/app/auth/forgot-password/form";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";
import env from "@/config/env";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Forgot Password? On NexNotes you can reset your password securely with ease.",
    description:
        "If you have forgot your NexNotes account password, no need to get worry. We provide a simple, secure and easy way to reset your password and get back your data easily.",
    openGraph: {
        title: "Forgot Password? On NexNotes you can reset your password securely with ease.",
        description:
            "If you have forgot your NexNotes account password, no need to get worry. We provide a simple, secure and easy way to reset your password and get back your data easily.",
        url: `${env.Frontend_URL}/auth/forgot-password`,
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

const ForgotPasswordPage = () => {
    return (
        <div className="flex overflow-auto justify-center items-center w-full min-h-dvh h-auto py-btn-4xl">
            <div className="fixed py-btn-sm w-full left-0 top-0 flex justify-center items-center z-0">
                <ThemeSwitcher></ThemeSwitcher>
            </div>
            <ForgotPasswordForm></ForgotPasswordForm>
        </div>
    );
};

export default ForgotPasswordPage;
