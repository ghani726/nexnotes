"use client";

import { Icon } from "@solar-icons/react/lib/types";
import { useState } from "react";

const Input = ({
    label,
    id,
    className,
    value,
    setValue,
    required = true,
    Icon,
    error,
    showError,
}: {
    label: string;
    id?: string;
    className?: string;
    error?: string;
    showError?: boolean;
    required?: boolean;
    Icon?: Icon;
    value: string;
    setValue: (data: typeof value) => void;
}) => {
    const [isClicked, setIsClicked] = useState(false);

    const isError = required
        ? (isClicked || showError) && error
        : isClicked && error && value;

    return (
        <div
            className={`flex flex-col animate-main gap-tight ${className}`.trim()}
        >
            <div className="relative w-full">
                <input
                    id={id}
                    type="text"
                    value={value}
                    onFocus={() => setIsClicked(true)}
                    onClick={() => setIsClicked(true)}
                    onChange={(e) => setValue(e.target.value)}
                    className={`peer input-box pl-12 pr-4 ${isError && "input-box-error"}`}
                    placeholder=" "
                />
                {Icon && (
                    <Icon
                        size={20}
                        className={`input-box-icon ${isError && "input-box-icon-error"}`}
                    ></Icon>
                )}

                <label
                    htmlFor="fullNameInput"
                    className={`input-box-label ${isError && "input-box-label-error"}`}
                >
                    {label}
                </label>
            </div>

            {isError && <p className="text-status-error px-btn-md">{error}</p>}
        </div>
    );
};

export default Input;
