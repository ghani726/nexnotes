"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { Login_Action } from "@/api/auth";
import toast from "react-hot-toast";
import Button from "@/components/common/Button";
import {
    emailSchema,
    passwordSchema,
    userNameSchema,
} from "@packages/validation";
import EmailVerificationDialog from "@/app/auth/EmailVerificationDialog";
import { GoogleButton } from "@/components/common/GoogleButton";
import { LockIcon, MentionCircleIcon } from "@solar-icons/react/linear";
import Input from "@/components/common/Input";

const LoginForm = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const toastShown = useRef(false);

    useEffect(() => {
        const message = searchParams.get("message");

        if (message && !toastShown.current) {
            toastShown.current = true;
            toast.error(message);
            router.replace("/auth/login");
        }
    }, [searchParams, router]);

    // 1. States
    const [first, setFirst] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [validate, setValidate] = useState(false);
    const [showEmailVerificationBanner, setShowEmailVerificationBanner] =
        useState(false);

    // 3.  Function to handle submit
    const handleSubmit = async () => {
        // 4. Validate and Prepare the object to send
        const finalObj = {
            password: password,
            remember: remember,
            email: "",
            userName: "",
        };
        let isValid = false;

        if (!passwordSchema.safeParse(password).success) isValid = true;
        else if (first.includes("@")) {
            if (!emailSchema.safeParse(first).success) isValid = true;
            finalObj.email = first;
        } else {
            if (!userNameSchema.safeParse(first).success) isValid = true;
            finalObj.userName = first;
        }

        if (isValid) return setValidate(true);

        setIsSubmitting(true);
        // 5. Make Request
        const { data } = await Login_Action(finalObj);

        setIsSubmitting(false);
        if (!data.success) {
            if (data.error === "EMAIL_NOT_VERIFIED")
                return setShowEmailVerificationBanner(true);
            toast.error(data.message);
        } else redirect("/app");
    };

    const validateFirst = !first.trim()
        ? "Email or Username is required"
        : first.includes("@")
          ? emailSchema.safeParse(first).error?.issues[0].message
          : userNameSchema.safeParse(first).error?.issues[0].message;

    // 6. Form
    return (
        <div className="bg-surface shadow-medium animate-main h-auto min-w-80 max-w-9/10 w-9/10 ms:w-auto ms:max-w-130 lg:max-w-140 ms:min-w-md p-inset-lg md:p-inset-xl rounded-5xl flex flex-col justify-center items-center gap-relaxed z-5 border-main">
            {!showEmailVerificationBanner && (
                <>
                    <div className="flex flex-col justify-center items-center gap-tight">
                        <h1 className="text-h2 text-brand">
                            Nex
                            <span className="text-primary-text">Notes</span>
                        </h1>
                        <p className="text-body-sm text-tertiary-text">
                            Sign in to your account
                        </p>
                    </div>
                    <div className="inputFields w-full flex flex-col gap-normal">
                        <Input
                            value={first}
                            setValue={setFirst}
                            label="Email or Username"
                            Icon={MentionCircleIcon}
                            showError={validate}
                            error={validateFirst}
                        ></Input>
                        <Input
                            value={password}
                            setValue={setPassword}
                            type="password"
                            label="Password"
                            Icon={LockIcon}
                            showError={validate}
                            error={""}
                        ></Input>
                        <div className="w-full flex justify-between items-center text-body-sm text-secondary-text px-btn-xs">
                            <label
                                htmlFor="remember-checkbox"
                                className="flex gap-tight"
                            >
                                <input
                                    onChange={(e) =>
                                        setRemember(e.target.checked)
                                    }
                                    id="remember-checkbox"
                                    type="checkbox"
                                    className="accent-brand"
                                />
                                Remember me
                            </label>
                            <Link
                                href="/auth/forgot-password"
                                className="text-brand text-link"
                            >
                                Forgot password?
                            </Link>
                        </div>
                    </div>
                    <div className="w-full flex flex-col justify-center items-center gap-tight">
                        <Button
                            isWidthFull={true}
                            isSubmitting={isSubmitting}
                            onClick={handleSubmit}
                        >
                            Sign In
                        </Button>
                        <div className="w-full flex gap-normal text-tertiary-text text-body-sm justify-center items-center">
                            <div className="h-px w-full bg-neutral"></div>
                            <span>OR</span>
                            <div className="h-px w-full bg-neutral"></div>
                        </div>
                        <GoogleButton></GoogleButton>
                    </div>
                    <div className="flex justify-center items-center text-body-sm text-secondary-text">
                        <p>{"Don't have an account?"}</p>
                        <pre> </pre>
                        <Link
                            href="/auth/register"
                            className="text-brand text-link"
                        >
                            Create One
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

export default LoginForm;
