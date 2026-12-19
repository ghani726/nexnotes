"use client";

import { Register_Action } from "@/api/auth";
import EmailVerificationDialog from "@/app/auth/EmailVerificationDialog";
import Button from "@/components/common/Button";
// import { registerSchema } from "@packages/validation/src/auth";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { redirect } from "next/navigation";
import { GoogleButton } from "@/components/common/GoogleButton";
import Input from "@/components/common/Input";
import {
    emailSchema,
    fullNameSchema,
    registerSchema,
    userNameSchema,
} from "@packages/validation";
import {
    LetterIcon,
    LockIcon,
    MentionCircleIcon,
    ShieldCheckIcon,
    UserCircleIcon,
} from "@solar-icons/react/linear";

const RegisterForm = () => {
    // 1. States
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        userName: "",
        password: "",
        confirmPassword: "",
    });
    const [validate, setValidate] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showEmailVerificationBanner, setShowEmailVerificationBanner] =
        useState(false);

    // 3.  Function to handle submit
    const handleSubmit = async () => {
        // 4. Validate and Prepare the object to send
        if (!registerSchema.safeParse(form).success) return setValidate(true);

        setIsSubmitting(true);
        // 5. Make Request
        const { data } = await Register_Action(form);

        setIsSubmitting(false);
        if (data.success) setShowEmailVerificationBanner(true);
        else toast.error(data.message);
    };

    // 6. Form
    return (
        <div className="bg-surface shadow-medium animate-main h-auto min-w-80 max-w-9/10 w-9/10 ms:w-auto ms:max-w-130 lg:max-w-140 ms:min-w-md  p-inset-lg md:p-inset-xl rounded-5xl flex flex-col justify-center items-center gap-relaxed z-5 border-main">
            {!showEmailVerificationBanner && (
                <>
                    <div className="flex flex-col justify-center items-center gap-tight">
                        <h1 className="text-h2 text-center">
                            Welcome to <span className="text-brand">Nex</span>
                            Notes
                        </h1>
                        <p className="text-body-sm text-tertiary-text">
                            {"Let's set up your account"}
                        </p>
                    </div>
                    <div className="inputFields w-full flex flex-col gap-normal">
                        <Input
                            value={form.fullName}
                            setValue={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    fullName: e as string,
                                }))
                            }
                            label="Full Name"
                            Icon={UserCircleIcon}
                            showError={validate}
                            error={
                                fullNameSchema.safeParse(form.fullName).error
                                    ?.issues[0].message
                            }
                        ></Input>
                        <Input
                            value={form.email}
                            setValue={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    email: e as string,
                                }))
                            }
                            label="Email"
                            type="email"
                            Icon={LetterIcon}
                            showError={validate}
                            error={
                                emailSchema.safeParse(form.email).error
                                    ?.issues[0].message
                            }
                        ></Input>
                        <Input
                            value={form.userName}
                            setValue={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    userName: e as string,
                                }))
                            }
                            label="Username"
                            Icon={MentionCircleIcon}
                            showError={validate}
                            error={
                                userNameSchema.safeParse(form.userName).error
                                    ?.issues[0].message
                            }
                        ></Input>
                        <Input
                            value={form.password}
                            setValue={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    password: e as string,
                                }))
                            }
                            type="password"
                            label="Password"
                            Icon={LockIcon}
                            showError={validate}
                            error={""}
                        ></Input>
                        <Input
                            value={form.confirmPassword}
                            setValue={(e) =>
                                setForm((prev) => ({
                                    ...prev,
                                    confirmPassword: e as string,
                                }))
                            }
                            type="confirmPassword"
                            label="Confirm Password"
                            Icon={ShieldCheckIcon}
                            showError={validate}
                            error={
                                form.password !== form.confirmPassword
                                    ? "Passwords do not match."
                                    : ""
                            }
                        ></Input>
                    </div>
                    <div className="w-full flex flex-col justify-center items-center gap-tight">
                        <Button
                            onClick={handleSubmit}
                            isWidthFull={true}
                            isSubmitting={isSubmitting}
                        >
                            Create Account
                        </Button>
                        <div className="w-full flex gap-normal text-tertiary-text text-body-sm justify-center items-center">
                            <div className="h-px w-full bg-neutral"></div>
                            <span>OR</span>
                            <div className="h-px w-full bg-neutral"></div>
                        </div>
                        <GoogleButton></GoogleButton>
                    </div>
                    <div className="flex justify-center items-center text-body-sm text-secondary-text">
                        <p>{"Already have an account?"}</p>
                        <pre> </pre>
                        <Link
                            href="/auth/login"
                            className="text-brand text-link"
                        >
                            Sign in
                        </Link>
                    </div>
                </>
            )}
            {showEmailVerificationBanner && (
                <EmailVerificationDialog></EmailVerificationDialog>
            )}
        </div>
    );
};

export default RegisterForm;
