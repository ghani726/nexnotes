import Button from "@/components/common/Button";
import { LetterIcon } from "@solar-icons/react/linear";
import { redirect } from "next/navigation";

const EmailVerificationDialog = () => {
    return (
        <>
            <div className="flex flex-col items-center text-center gap-tight">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <LetterIcon size={30}></LetterIcon>
                </div>

                <h2 className="text-h2 text-brand">Email sent successfully!</h2>

                <p className="text-secondary-text text-body-sm">
                    We've sent an email to your inbox. Please check your email
                    and follow the instructions to continue.
                </p>
            </div>

            <div className="w-full rounded-3xl bg-background p-inset-md text-left">
                <p className="text-body-lg">Didn't receive the email?</p>
                <p className="text-caption text-tertiary-text">
                    Check your spam folder or try again in a few minutes. Log in
                    to request a new email.
                </p>
            </div>

            <Button isWidthFull={true} href="/auth/login" redirectIt={true}>Got it</Button>
        </>
    );
};

export default EmailVerificationDialog;
