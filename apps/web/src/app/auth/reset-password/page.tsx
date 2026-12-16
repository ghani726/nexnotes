import { Reset_Password_GET_Action } from "@/api/auth";
import ResetPasswordForm from "@/app/auth/reset-password/form";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";
import env from "@/config/env";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Reset Password by a password reset link. On NexNotes you can reset your password securely with ease.",
    description:
        "If you have forgot your NexNotes account password, no need to get worry. We provide a simple, secure and easy way to reset your password and get back your data easily.",
    openGraph: {
        title: "Reset you NexNotes account password by a link sent to your email. On NexNotes you can reset your password securely with ease.",
        description:
            "We send a password reset link to your email, by clicking on that link you are taken to NexNotes website to securely reset you account's password. You existing sessions would be deleted, and you would need to sign in again.",
        url: `${env.Frontend_URL}/auth/reset-password`,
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
type Props = { searchParams: Promise<{ token?: string }> };
const ResetPasswordPage = async ({ searchParams }: Props) => {
    const { token } = await searchParams;
    let isVerified = false;

    const TOKEN_REGEX = /^[A-Za-z0-9_-]{86}$/;
    if (TOKEN_REGEX.test(token ?? "")) {
        const { data } = await Reset_Password_GET_Action(token ?? "");
        if (data.success) isVerified = true;
    }

    return (
        <div className="flex overflow-auto justify-center items-center w-full min-h-dvh h-auto py-btn-4xl">
            <div className="fixed py-btn-sm w-full left-0 top-0 flex justify-center items-center z-0">
                <ThemeSwitcher></ThemeSwitcher>
            </div>
            <ResetPasswordForm
                error={!isVerified}
                token={token ?? ""}
            ></ResetPasswordForm>
        </div>
    );
};

export default ResetPasswordPage;
