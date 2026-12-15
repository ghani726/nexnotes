import { Verify_Email_Action } from "@/api/auth";
import Button from "@/components/common/Button";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";
import env from "@/config/env";
import { LetterIcon } from "@solar-icons/react/linear";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Verify your email address",
    description:
        "Open this link to verify your email address and start using your account.",
    openGraph: {
        title: "Click on this link to verify your email address and start using your account.",
        description:
            "This is a email verification link sent to your email when you register a new account. The link is valid for 24 hours after creation. If this link expires, you can request a new one by logging in.",
        url: `${env.Frontend_URL}/auth/verify-email`,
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
type Props = { searchParams: Promise<{ token?: string }> };
const VerifyEmailPage = async ({ searchParams }: Props) => {
    const { token } = await searchParams;
    let isVerified = false;

    const TOKEN_REGEX = /^[A-Za-z0-9_-]{86}$/;
    if (TOKEN_REGEX.test(token ?? "")) {
        const { data } = await Verify_Email_Action(token ?? "");
        if (data.success) isVerified = true;
    }

    return (
        <div className="flex overflow-auto justify-center items-center w-full min-h-dvh h-auto py-btn-4xl">
            <div className="fixed py-btn-sm w-full left-0 top-0 flex justify-center items-center z-0">
                <ThemeSwitcher></ThemeSwitcher>
            </div>
            <div className="bg-surface shadow-medium animate-main h-auto min-w-80 max-w-9/10 w-9/10 ms:w-auto ms:max-w-130 lg:max-w-140 ms:min-w-md  p-inset-lg md:p-inset-xl rounded-5xl flex flex-col justify-center items-center gap-relaxed z-5 border-main">
                {isVerified ? (
                    <>
                        <div className="flex flex-col items-center text-center gap-tight">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-status-success/10 text-status-success">
                                <LetterIcon size={30} />
                            </div>

                            <h2 className="text-h2 text-status-success">
                                Email verified!
                            </h2>

                            <p className="text-secondary-text text-center text-body">
                                Your email address has been successfully
                                verified. Your account is now ready to use.
                            </p>
                        </div>

                        <div className="w-full rounded-3xl bg-background p-inset-md text-left">
                            <p className="text-body-lg">
                                Verification complete
                            </p>

                            <p className="text-caption text-tertiary-text">
                                You can now sign in to your NexNotes account.
                            </p>
                        </div>

                        <Button
                            isWidthFull={true}
                            href="/auth/login"
                            redirectIt={true}
                        >
                            Go to Sign In
                        </Button>
                    </>
                ) : (
                    <>
                        <div className="flex flex-col items-center text-center gap-tight">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-status-error/10 text-status-error">
                                <LetterIcon size={30} />
                            </div>

                            <h2 className="text-h2 text-status-error">
                                Verification failed
                            </h2>
                            <p className="text-secondary-text text-center text-body-sm">
                                We couldn't verify your email address. Your
                                verification link may have expired or is
                                invalid.
                            </p>
                        </div>

                        <div className="w-full rounded-3xl bg-background p-inset-md text-left">
                            <p className="text-body-lg">What should you do?</p>
                            <p className="text-caption text-tertiary-text">
                                Please log in to your account and request a new
                                verification email.
                            </p>
                        </div>

                        <Button
                            isWidthFull={true}
                            href="/auth/login"
                            redirectIt={true}
                        >
                            Go to Sign In
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
};

export default VerifyEmailPage;
