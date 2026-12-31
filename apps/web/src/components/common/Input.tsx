"use client";

import { Icon } from "@solar-icons/react/lib/types";
import { EyeIcon, EyeOffIcon } from "@solar-icons/react/linear";
import { useState } from "react";

const Input = ({
    label,
    id,
    className,
    value,
    setValue,
    type = "text",
    required = true,
    Icon,
    error,
    showError,
    helperText,
}: {
    label: string;
    id?: string;
    className?: string;
    error?: string;
    type?: "text" | "email" | "password" | "confirmPassword";
    showError?: boolean;
    required?: boolean;
    Icon?: Icon;
    value: string;
    setValue: (data: string) => void;
    helperText?: string;
}) => {
    const [isClicked, setIsClicked] = useState(false);
    const [passwordHidden, setPasswordHidden] = useState(true); //for type 'password' and 'confirmPassword'

    // For type 'password' only
    const passwordReg =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%*?&_\-\. ])[A-Za-z\d!@#$%*?&_\-\. ]{8,32}$/;

    const ERROR =
        type === "password"
            ? !passwordReg.test(value as string) || error
            : error;

    const isError = required
        ? (isClicked || showError) && ERROR
        : isClicked && ERROR && value;

    return (
        <div
            className={`flex flex-col animate-main gap-xs ${className}`.trim()}
        >
            <div className="relative w-full">
                <input
                    id={id ?? label}
                    type={type === "confirmPassword" ? "password" : type}
                    value={value}
                    onFocus={() => setIsClicked(true)}
                    onClick={() => setIsClicked(true)}
                    onChange={(e) => setValue(e.target.value)}
                    className={`peer input-box ${Icon ? "pl-12" : "pl-4"} ${type === "password" || type === "confirmPassword" ? "pr-12" : "pr-4"} ${isError && "input-box-error"}`}
                    placeholder=" "
                />
                {Icon && (
                    <Icon
                        size={20}
                        className={`input-box-icon ${isError && "input-box-icon-error"}`}
                    ></Icon>
                )}

                {(type === "password" || type === "confirmPassword") && (
                    <button
                        className={`input-box-icon-password ${isError && "input-box-label-error"}`}
                        onClick={() => setPasswordHidden((prev) => !prev)}
                    >
                        {passwordHidden ? (
                            <EyeIcon size={20} />
                        ) : (
                            <EyeOffIcon size={20} />
                        )}
                    </button>
                )}

                <label
                    htmlFor={id ?? label}
                    className={`input-box-label ${Icon ? "left-11" : "left-md"} ${isError && "input-box-label-error"}`}
                >
                    {label}
                </label>
            </div>

            {isError && type === "password" && typeof value === "string" && (
                <div
                    className={`p-md flex flex-col bg-background rounded-4xl border-main`}
                >
                    <div
                        className={`${value.length >= 8 && value.length <= 32 ? "text-status-success" : "text-status-error-subtle-text"} font-normal flex justify-start items-center gap-xs text-body-sm`}
                    >
                        <span
                            className={`min-h-2 min-w-2 aspect-square rounded-full ${value.length >= 8 && value.length <= 32 ? "bg-status-success" : "bg-status-error"}`}
                        ></span>
                        Must be between 8-32 characters.
                    </div>

                    <div
                        className={`${/(?=.*[a-z])/.test(value) ? "text-status-success" : "text-status-error-subtle-text"} font-normal flex justify-start items-center gap-xs text-body-sm`}
                    >
                        <span
                            className={`min-h-2 min-w-2 aspect-square rounded-full ${/(?=.*[a-z])/.test(value) ? "bg-status-success" : "bg-status-error"}`}
                        ></span>
                        Include a lowercase letter (a-z).
                    </div>

                    <div
                        className={`${/(?=.*[A-Z])/.test(value) ? "text-status-success" : "text-status-error-subtle-text"} font-normal flex justify-start items-center gap-xs text-body-sm`}
                    >
                        <span
                            className={`min-h-2 min-w-2 aspect-square rounded-full ${/(?=.*[A-Z])/.test(value) ? "bg-status-success" : "bg-status-error"}`}
                        ></span>
                        Include an uppercase letter (A-Z).
                    </div>

                    <div
                        className={`${/(?=.*\d)/.test(value) ? "text-status-success" : "text-status-error-subtle-text"} font-normal flex justify-start items-center gap-xs text-body-sm`}
                    >
                        <span
                            className={`min-h-2 min-w-2 aspect-square rounded-full ${/(?=.*\d)/.test(value) ? "bg-status-success" : "bg-status-error"}`}
                        ></span>
                        Include a number (0-9).
                    </div>

                    <div
                        className={`${/(?=.*[!@#$%^&*_\-\.])/.test(value) ? "text-status-success" : "text-status-error-subtle-text"} font-normal flex justify-start items-center gap-xs text-body-sm`}
                    >
                        <span
                            className={`min-h-2 min-w-2 aspect-square rounded-full ${/(?=.*[!@#$%^&*_\-\.])/.test(value) ? "bg-status-success" : "bg-status-error"}`}
                        ></span>
                        Include a special character (!, @, #, $, %, ^, &, *, _,
                        -, .)
                    </div>
                    <div
                        className={`${value.length > 0 && !/^[A-Za-z\d!@#$%^&*_\-\. ]+$/.test(value) ? "text-status-error-subtle-text" : "hidden"} font-normal flex justify-start items-center gap-xs text-body-sm`}
                    >
                        <span
                            className={`min-h-2 min-w-2 aspect-square rounded-full ${value.length > 0 && !/^[A-Za-z\d!@#$%^&*_\-\. ]+$/.test(value) ? "bg-status-error" : "hidden"}`}
                        ></span>
                        Password contains unsupported characters.
                    </div>
                </div>
            )}

            {((isError && type !== "password") || helperText) && (
                <p
                    className={`${isError ? "text-status-error-subtle-text" : "text-secondary-text"} px-btn-md text-body-sm`}
                >
                    {error ? error : helperText}
                </p>
            )}
        </div>
    );
};

export default Input;
