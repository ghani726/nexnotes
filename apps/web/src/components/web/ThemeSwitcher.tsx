"use client";

import { DisplayIcon, MoonIcon, Sun2Icon } from "@solar-icons/react/dynamic";
import { useEffect, useState } from "react";

const ThemeSwitcher = ({
    isCol = false,
    isWidthFull = false,
    showShadow = false,
}: {
    isCol?: boolean;
    isWidthFull?: boolean;
    showShadow?: boolean;
}) => {
    const [mounted, setMounted] = useState(false);
    const [slider, setSlider] = useState(0); // 0: system, 1: light, 2: dark

    useEffect(() => {
        setMounted(true); //eslint-disable-line
        const savedTheme = localStorage.getItem("theme") || "system";

        if (savedTheme === "light") setSlider(1);
        else if (savedTheme === "dark") setSlider(2);
        else setSlider(0);
    }, []);

    const handleThemeChange = (newSliderValue: number) => {
        setSlider(newSliderValue);

        const newTheme =
            newSliderValue === 0
                ? "system"
                : newSliderValue === 1
                  ? "light"
                  : "dark";

        localStorage.setItem("theme", newTheme);

        if (newTheme === "light") {
            document.documentElement.classList.remove("dark");
        } else if (newTheme === "dark") {
            document.documentElement.classList.add("dark");
        } else if (newTheme === "system") {
            const isSystemDark = window.matchMedia(
                "(prefers-color-scheme: dark)",
            ).matches;

            if (isSystemDark) document.documentElement.classList.add("dark");
            else document.documentElement.classList.remove("dark");
        }
    };

    const iconClass = `${
        isCol ? "w-full aspect-square" : "h-full aspect-square shrink-0"
    } flex justify-center items-center p-0 rounded-full z-1 cursor-pointer focus-visible:outline-1 focus-visible:outline-brand-hover`;

    const divClass = `flex relative ${
        isCol
            ? "flex-col w-full"
            : isWidthFull
              ? "flex-row box-content aspect-3/1 min-h-10 w-[calc(100%_-_2px)]"
              : "flex-row box-content h-10 w-fit"
    } justify-center items-center rounded-full border-main bg-surface ${
        showShadow ? "shadow-medium" : ""
    }`;

    const sliderClass = `${
        isCol
            ? "absolute top-0 left-0 h-1/3 w-full"
            : "absolute top-0 left-0 h-full aspect-square"
    } rounded-full bg-brand hover:bg-brand-hover transition-transform duration-300 pointer-events-none`;

    const sliderStyle = {
        transform: isCol
            ? `translateY(${slider * 100}%)`
            : `translateX(${slider * 100}%)`,
    };

    if (!mounted) {
        return (
            <div className={divClass}>
                <div
                    className={`${sliderClass} ${
                        isCol ? "" : "transition-none"
                    }`}
                    style={{ transform: "translate(0%)" }}
                />

                <button className={iconClass}>
                    <DisplayIcon size={20} />
                </button>

                <button className={iconClass}>
                    <Sun2Icon size={20} />
                </button>

                <button className={iconClass}>
                    <MoonIcon size={20} />
                </button>
            </div>
        );
    }

    return (
        <div suppressHydrationWarning className={divClass}>
            <div
                suppressHydrationWarning
                className={sliderClass}
                style={sliderStyle}
            />

            <button
                suppressHydrationWarning
                title="System Theme"
                onClick={() => handleThemeChange(0)}
                className={`${iconClass} ${
                    slider === 0 && "text-contrast font-semibold"
                }`}
            >
                <DisplayIcon
                    weight={slider === 0 ? "Bold" : "Linear"}
                    size={20}
                />
            </button>

            <button
                suppressHydrationWarning
                title="Light Theme"
                onClick={() => handleThemeChange(1)}
                className={`${iconClass} ${
                    slider === 1 && "text-contrast font-semibold"
                }`}
            >
                <Sun2Icon weight={slider === 1 ? "Bold" : "Linear"} size={20} />
            </button>

            <button
                suppressHydrationWarning
                title="Dark Theme"
                onClick={() => handleThemeChange(2)}
                className={`${iconClass} ${
                    slider === 2 && "text-contrast font-semibold"
                }`}
            >
                <MoonIcon weight={slider === 2 ? "Bold" : "Linear"} size={20} />
            </button>
        </div>
    );
};

export default ThemeSwitcher;
