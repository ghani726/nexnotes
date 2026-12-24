"use client";

import { LoaderIcon } from "@solar-icons/react/linear";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

const Button = ({
    // Design
    intent = "PRIMARY",
    variant = "SOLID",
    size = "md",
    isSquare = false,
    isWidthFull = false,
    showShadow = false,
    showBorder = false,

    // Basic Details
    title = "Button",
    id,
    className,
    children,

    // Functionality
    isSubmitting = false,
    onClick,
    redirectIt,
    href,
}: {
    // Design
    intent?: "PRIMARY" | "SECONDARY" | "DESTRUCTIVE";
    variant?: "SOLID" | "OUTLINE";
    size?: "sm" | "md" | "lg" | "xl" | "null";
    isSquare?: boolean;
    isWidthFull?: boolean;
    showShadow?: boolean;
    showBorder?: boolean;

    // Basic Details
    title?: string;
    className?: string;
    id?: string;
    children: ReactNode;

    // Functionality
    isSubmitting?: boolean;
    onClick?: () => void;
    href?: string;
    redirectIt?: boolean;
}) => {
    // 1. An array to store all the classes
    const styles = [];

    // 2. Configure the size of the button
    if (size === "sm") styles.push("px-md h-10 max-h-10 text-body-sm");
    else if (size === "md") styles.push("px-lg h-12 max-h-12");
    else if (size === "lg") styles.push("px-xl h-14 max-h-14");
    else if (size === "xl") styles.push("px-2xl h-16 max-h-16");
    else if (size === "null") styles.push("");

    // 3. Configure styling by intent and variant
    if (intent === "PRIMARY")
        variant === "SOLID"
            ? styles.push("button-primary-solid", "text-link")
            : styles.push("button-primary-outline");
    else if (intent === "SECONDARY")
        variant === "SOLID"
            ? styles.push("button-secondary-solid", "text-link")
            : styles.push("button-secondary-outline");
    else if (intent === "DESTRUCTIVE")
        variant === "SOLID"
            ? styles.push("button-destructive-solid", "text-link")
            : styles.push("button-destructive-outline");

    // 4. Add conditional styles
    if (isSquare) styles.push("p-0! aspect-square!");
    if (isWidthFull) styles.push("w-full!");
    if (showShadow) styles.push("shadow-medium");
    if (showBorder) styles.push("border-main");

    // 5. Get a router instance to perform routing
    const router = useRouter();

    return (
        <button
            id={id ?? ""}
            title={title}
            // 6. Run the desired function conditionally or perform routing
            onClick={() =>
                // 6.1 If href was provided then do it
                href
                    ? // 6.1.1 If current pathname matches required one, then do a reload else
                      window.location.pathname === href
                        ? window.location.reload()
                        : // 6.1.1.1 Check if it asks o redirect, if it asks to, then redirect else do a simple navigation
                          redirectIt
                          ? router.replace(href)
                          : router.push(href ?? "/")
                    : // 6.1.2 If there was no href, then run the required function
                      onClick && onClick()
            }
            disabled={isSubmitting}
            className={`${styles.join(" ")} ${className ? className : ""}`}
        >
            {/* 7. Only render either loader or the title */}
            {isSubmitting ? (
                <LoaderIcon size={20} className="animate-spin"></LoaderIcon>
            ) : (
                children
            )}
        </button>
    );
};

export default Button;
