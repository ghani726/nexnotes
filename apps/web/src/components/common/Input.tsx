"use client";

import HandleOutsideClick from "@/utils/HandleOutsideClick";
import { Icon } from "@solar-icons/react/lib/types";
import { Dispatch, ReactNode, SetStateAction, useState } from "react";

const Input = ({
    label,
    id,
    className,
    value,
    setValue,
    required = true,
    Icon,
    error,
}: {
    label: string;
    id?: string;
    className?: string;
    error?: string;
    required: boolean;
    Icon?: Icon;
    value: string;
    setValue: Dispatch<SetStateAction<typeof value>>;
}) => {
    const [isClicked, setIsClicked] = useState(false);

    const obj = !required
        ? HandleOutsideClick(() => setIsClicked(false))
        : null;

    // const icon = () => (

    // );
    return (
        <div className="flex flex-col animate-main gap-tight">
            <div className="relative w-full">
                <input
                    ref={obj?.ref || null}
                    id={id}
                    type="text"
                    value={value}
                    onFocus={() => setIsClicked(true)}
                    onClick={() => {
                        setIsClicked(true);
                        obj?.reset?.();
                    }}
                    onChange={(e) => setValue(e.target.value)}
                    className={`peer input-box pl-12 pr-4 ${isClicked && "input-box-error"}`}
                    placeholder=" "
                />
                {Icon && (
                    <Icon
                        size={20}
                        className={`input-box-icon ${isClicked && "input-box-icon-error"}`}
                    ></Icon>
                )}

                <label
                    htmlFor="fullNameInput"
                    className={`input-box-label ${isClicked && "input-box-label-error"}`}
                >
                    {label}
                </label>
            </div>

            {isClicked && error && (
                <p className="text-status-error px-btn-md">{error}</p>
            )}
        </div>
    );
};

export default Input;
