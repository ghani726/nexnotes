"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Button from "@/components/common/Button";
import { passwordSchema } from "@packages/validation";
import { Forgot_Password_Action, Reset_Password_POST_Action } from "@/api/auth";
import {
    LetterIcon,
    LockIcon,
    ShieldCheckIcon,
} from "@solar-icons/react/linear";
import Input from "@/components/common/Input";

const ResetPasswordForm = ({
    error,
    token,
}: {
    error: boolean;
    token: string;
}) => {
    // 1. States
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validate, setValidate] = useState(false);
    const [success, setSuccess] = useState(false);

    // 3.  Function to handle submit
    const handleSubmit = async () => {
        // 3.1. Validate and Prepare the object to send
        let isInValid = false;

        if (!passwordSchema.safeParse(password).success) isInValid = true;
        if (password !== confirmPassword) isInValid = true;
        if (isInValid) return setValidate(true);

        setIsSubmitting(true);

        // 3.2. Make Request
        const { data } = await Reset_Password_POST_Action(token, password);
        setIsSubmitting(false);

        // 3.3. If success, mark email sent as true, else show error
        if (data.success) setSuccess(true);
        else toast.error(data.message);
    };

    // 4. Form
    return (
        <div className="bg-surface shadow-medium animate-main h-auto min-w-80 max-w-9/10 w-9/10 ms:w-auto ms:max-w-130 ms:min-w-md p-inset-lg md:p-inset-xl rounded-5xl flex flex-col justify-center items-center gap-relaxed z-5 border-main">
            {!success && !error && (
                <>
                    <div className="flex flex-col justify-center items-center gap-tight">
                        <h1 className="text-h2 text-brand">
                            Nex
                            <span className="text-primary-text">Notes</span>
                        </h1>
                        <h2 className="text-h4">Reset your password</h2>
                        <p className="text-body-sm text-tertiary-text">
                            Enter a new password to set to your account
                        </p>
                    </div>
                    <div className="inputFields w-full flex flex-col gap-normal">
                        <Input
                            value={password}
                            setValue={setPassword}
                            type="password"
                            label="Password"
                            Icon={LockIcon}
                            showError={validate}
                            error={""}
                        ></Input>
                        <Input
                            value={confirmPassword}
                            setValue={setConfirmPassword}
                            type="confirmPassword"
                            label="Confirm Password"
                            Icon={ShieldCheckIcon}
                            showError={validate}
                            error={
                                password !== confirmPassword
                                    ? "Passwords do not match."
                                    : ""
                            }
                        ></Input>
                    </div>
                    <Button
                        isWidthFull={true}
                        isSubmitting={isSubmitting}
                        onClick={handleSubmit}
                    >
                        Update Password
                    </Button>
                </>
            )}
            {!error && success && (
                <>
                    <div className="flex flex-col items-center text-center gap-tight">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                            <LockIcon size={30}></LockIcon>
                        </div>

                        <h2 className="text-h2 text-brand">
                            Password Reset Successful!
                        </h2>

                        <p className="text-secondary-text text-body-sm">
                            Your NexNotes password has been changed successfully
                            and all of your sessions have been deleted
                            successfully.
                        </p>
                    </div>

                    <Button
                        isWidthFull={true}
                        href="/auth/login"
                        redirectIt={true}
                    >
                        Continue to Sign In
                    </Button>
                </>
            )}
            {error && (
                <>
                    <div className="flex flex-col items-center text-center gap-tight">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand">
                            <LockIcon size={30}></LockIcon>
                        </div>

                        <h2 className="text-h2 text-brand">
                            This reset link is no longer valid.
                        </h2>

                        <p className="text-secondary-text text-body-sm">
                            This password reset link may have expired or already
                            been used. Please request a new one to continue.
                        </p>
                    </div>

                    <Button
                        isWidthFull={true}
                        href="/auth/forgot-password"
                        redirectIt={true}
                    >
                        Request a New Reset Link
                    </Button>
                </>
            )}
        </div>
    );
};

export default ResetPasswordForm;
