"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Button from "@/components/common/Button";
import UsernameOrEmailInput from "@/components/app/inputs/UsernameOrEmail";
import { emailSchema } from "@packages/validation/src/common";

const ForgotPasswordForm = () => {
    // 1. States
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validate, setValidate] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    // 3.  Function to handle submit
    const handleSubmit = async () => {
        // 4. Validate and Prepare the object to send

        if (!emailSchema.safeParse(email).success) return setValidate(true);

        setIsSubmitting(true);
        // 5. Make Request
        // const { data } = await Login_Action();

        setIsSubmitting(false);
        // if (!data.success) {
        //     if (data.error === "EMAIL_NOT_VERIFIED")
        //         return setShowEmailVerificationBanner(true);
        //     toast.error(data.message);
        // }
    };

    // 6. Form
    return (
        <div className="bg-surface shadow-medium animate-main h-auto min-w-80 max-w-9/10 w-9/10 ms:w-auto ms:max-w-130 lg:max-w-140 ms:min-w-md p-inset-lg md:p-inset-xl rounded-5xl flex flex-col justify-center items-center gap-relaxed z-5 border-main">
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
                        <UsernameOrEmailInput
                            value={email}
                            setValue={setEmail}
                            type="email"
                            validate={validate}
                        ></UsernameOrEmailInput>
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
        </div>
    );
};

export default ForgotPasswordForm;
