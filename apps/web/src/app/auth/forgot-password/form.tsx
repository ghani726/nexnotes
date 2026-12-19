"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Button from "@/components/common/Button";
import { emailSchema } from "@packages/validation";
import { Forgot_Password_Action } from "@/api/auth";
import { LetterIcon } from "@solar-icons/react/linear";
import Input from "@/components/common/Input";

const ForgotPasswordForm = () => {
    // 1. States
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validate, setValidate] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    // 3.  Function to handle submit
    const handleSubmit = async () => {
        // 3.1. Validate and Prepare the object to send
        if (!emailSchema.safeParse(email).success) return setValidate(true);

        setIsSubmitting(true);
        // 3.2. Make Request
        const { data } = await Forgot_Password_Action(email);

        setIsSubmitting(false);

        // 3.3. If success, mark email sent as true, else show error
        if (data.success) setEmailSent(true);
        else toast.error(data.message);
    };

    // 4. Form
    return (
        <div className="bg-surface shadow-medium animate-main h-auto min-w-80 max-w-9/10 w-9/10 ms:w-auto ms:max-w-130 ms:min-w-md p-inset-lg md:p-inset-xl rounded-5xl flex flex-col justify-center items-center gap-relaxed z-5 border-main">
            {!emailSent && (
                <>
                    <div className="flex flex-col justify-center items-center gap-tight">
                        <h1 className="text-h2 text-brand">
                            Nex
                            <span className="text-primary-text">Notes</span>
                        </h1>
                        <h2 className="text-h4">Forgot your password?</h2>
                        <p className="text-body-sm text-tertiary-text">
                            Enter your email address and we'll send you a
                            password reset link.
                        </p>
                    </div>
                    <div className="inputFields w-full flex flex-col gap-normal">
                        <Input
                            value={email}
                            setValue={setEmail}
                            label="Email"
                            type="email"
                            Icon={LetterIcon}
                            showError={validate}
                            error={
                                emailSchema.safeParse(email).error?.issues[0]
                                    .message
                            }
                        ></Input>
                    </div>
                    <Button
                        isWidthFull={true}
                        isSubmitting={isSubmitting}
                        onClick={handleSubmit}
                    >
                        Send Reset Link
                    </Button>
                    <div className="flex justify-center items-center text-body-sm text-secondary-text">
                        <p>{"Back to"}</p>
                        <pre> </pre>
                        <Link
                            href="/auth/login"
                            className="text-brand text-link"
                        >
                            Sign In
                        </Link>
                    </div>
                </>
            )}
            {emailSent && (
                <>
                    <div className="flex flex-col items-center text-center gap-tight">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                            <LetterIcon size={30}></LetterIcon>
                        </div>

                        <h2 className="text-h2 text-brand">Check your email</h2>

                        <p className="text-secondary-text text-body-sm">
                            If an account exists with that email address, you'll
                            receive a password reset link shortly.
                        </p>
                    </div>

                    <div className="w-full rounded-3xl bg-background p-inset-md text-left">
                        <p className="text-body-lg">
                            Didn't receive the email?
                        </p>
                        <p className="text-caption text-tertiary-text">
                            Check your spam folder or request another after a
                            short wait.
                        </p>
                    </div>

                    <Button
                        isWidthFull={true}
                        href="/auth/login"
                        redirectIt={true}
                    >
                        Got it
                    </Button>
                </>
            )}
        </div>
    );
};

export default ForgotPasswordForm;
