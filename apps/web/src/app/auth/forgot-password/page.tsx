import ForgotPasswordForm from "@/app/auth/forgot-password/form";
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

const ForgotPasswordPage = () => <ForgotPasswordForm></ForgotPasswordForm>;

export default ForgotPasswordPage;
