"use client";
// import { Home, PieChart, Wallet, Ellipsis, Receipt } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    CheckCircleIcon,
    NotebookIcon,
    UserCircleIcon,
    UsersGroupRoundedIcon,
} from "@solar-icons/react/dynamic";
const Navbar = () => {
    const [slider, setSlider] = useState(0);

    const path = usePathname();
    useEffect(() => {
        if (path === "/app" || path === "/app/")
            setSlider(0); //eslint-disable-line
        else if (path.startsWith("/app/tasks")) setSlider(1);
        else if (path.startsWith("/app/shared")) setSlider(2);
        else if (path.startsWith("/app/you")) setSlider(3);
    }, [path]);

    const iconClass = "h-5 w-5 z-5 shrink-0";
    const iconSize = 24;
    const Links = [
        {
            to: "/app",
            number: 0,
            icon: (
                <NotebookIcon
                    weight={slider === 0 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                ></NotebookIcon>
            ),
            name: "Notes",
        },
        {
            to: "/app/tasks",
            number: 1,
            icon: (
                <CheckCircleIcon
                    weight={slider === 1 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                ></CheckCircleIcon>
            ),
            name: "Tasks",
        },
        {
            to: "/app/shared",
            number: 2,
            icon: (
                <UsersGroupRoundedIcon
                    weight={slider === 2 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                ></UsersGroupRoundedIcon>
            ),
            name: "Shared",
        },
        {
            to: "/app/you",
            number: 3,
            icon: (
                <UserCircleIcon
                    weight={slider === 3 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                ></UserCircleIcon>
            ),
            name: "You",
        },
    ];
    return (
        <nav
            className={`flex p-inset-2xs md:sr-only fixed bottom-3 left-1/2 -translate-x-1/2 rounded-full opacity-100 -translate-y md:-translate-y-full md:opacity-0 transition-all ease-in-out duration-300 justify-center items-center bg-surface dark:bg-gray-800 shadow-large max-h-16 h-14`}
        >
            <div className="flex justify-around items-center h-full relative">
                <div
                    style={{
                        transform: `translateX(${slider * 100}%)`,
                    }}
                    className="absolute inset-y-0 left-0 animate-main rounded-full h-full w-1/4 bg-brand z-2"
                ></div>
                {Links.map((e) => (
                    <Link
                        key={e.number}
                        title={e.name}
                        href={"/app"}
                        onClick={() =>
                            slider !== e.number && setSlider(e.number)
                        }
                        className={`p-inset-md w-18 h-full flex justify-center items-center rounded-full cursor-pointer animate-main ${slider === e.number ? "text-contrast" : "hover:bg-gray-100 dark:hover:bg-gray-900"}`}
                    >
                        {e.icon}
                    </Link>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
