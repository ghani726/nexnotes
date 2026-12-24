"use client";

import Button from "@/components/common/Button";
import Logout from "@/utils/Logout";
import useMediaQuery from "@/utils/useMediaQuery";

import {
    ArchiveDownMinimalisticIcon,
    ChatRoundQuestionMarkIcon,
    CheckCircleIcon,
    LogoutIcon,
    NotebookIcon,
    PanelLeftCloseIcon,
    PanelLeftOpenIcon,
    TrashBinTrashIcon,
    UserCircleIcon,
    UsersGroupRoundedIcon,
} from "@solar-icons/react/dynamic";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const Sidebar = ({
    hide,
    setHide,
}: {
    hide: boolean;
    setHide: (value: boolean | ((value: boolean) => boolean)) => void;
}) => {
    const path = usePathname();
    const router = useRouter();
    const isDesktop = useMediaQuery();

    // Determine active navigation item directly from the current route.
    const slider =
        path === "/app" || path === "/app/"
            ? 0
            : path === "/app/tasks" || path.startsWith("/app/tasks/")
              ? 1
              : path === "/app/shared" || path.startsWith("/app/shared/")
                ? 2
                : path === "/app/trash" || path.startsWith("/app/trash/")
                  ? 3
                  : path === "/app/archived" ||
                      path.startsWith("/app/archived/")
                    ? 4
                    : path === "/app/you" || path.startsWith("/app/you/")
                      ? 5
                      : 0;

    const isTopLevelAppRoute = /^\/app(?:\/[^/]+)?\/?$/.test(path);

    // Classes
    const navElementClass = (num: number) =>
        `relative w-full min-w-0 h-13.5 flex items-center shrink-0 rounded-full p-md cursor-pointer animate-main ${hide ? "max-w-14 aspect-square" : "max-w-36 pl-13"} ${slider === num ? "text-contrast" : "hover:bg-brand/10"}`;

    const navClass = `${hide ? "max-w-14" : "max-w-36"} w-full shrink-0 rounded-[1.75rem] flex flex-col justify-center items-center bg-surface shadow-medium relative border-main animate-main`;

    // Only used when the sidebar is expanded.
    const labelClass = `block min-w-0 w-full truncate whitespace-nowrap font-semibold text-sm z-5 animate-slide-in-left`;

    const iconClass =
        "absolute top-1/2 left-[1.0625rem] -translate-y-1/2 h-5 w-5 z-5 shrink-0";

    const iconSize = 20;

    // Navigation links
    const Links = [
        {
            to: "/app",
            number: 0,
            icon: (
                <NotebookIcon
                    weight={slider === 0 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                />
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
                />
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
                />
            ),
            name: "Shared",
        },
        {
            to: "/app/trash",
            number: 3,
            icon: (
                <TrashBinTrashIcon
                    weight={slider === 3 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                />
            ),
            name: "Trash",
        },
        {
            to: "/app/archived",
            number: 4,
            icon: (
                <ArchiveDownMinimalisticIcon
                    weight={slider === 4 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                />
            ),
            name: "Archived",
        },
        {
            to: "/app/you",
            number: 5,
            icon: (
                <UserCircleIcon
                    weight={slider === 5 ? "Bold" : "Linear"}
                    className={iconClass}
                    size={iconSize}
                />
            ),
            name: "You",
        },
    ];

    return (
        <aside
            inert={!isDesktop || !isTopLevelAppRoute}
            className={`fixed flex flex-col justify-between items-start h-full ${hide ? "min-w-18 max-w-18" : "min-w-40"} p-xs gap-md -translate-x-18 md:translate-x-0 animate-main opacity-0 md:opacity-100 pointer-events-none md:pointer-events-auto`}
        >
            {/* Expand / Collapse */}
            <Button
                showShadow={true}
                showBorder={true}
                intent="SECONDARY"
                size="lg"
                className={`w-full ${hide ? "max-w-14" : "max-w-36"} p-0!`}
                isSquare={hide}
                onClick={() => setHide((prev) => !prev)}
            >
                <div className="flex justify-center items-center w-full! hover:bg-brand/10 h-full rounded-full">
                    {hide ? (
                        <PanelLeftOpenIcon
                            className={`${iconClass} left-10`}
                            size={20}
                        />
                    ) : (
                        <PanelLeftCloseIcon
                            className={`${iconClass} left-10`}
                            size={20}
                        />
                    )}

                    {!hide && <span className={labelClass}>Close</span>}
                </div>
            </Button>

            {/* Main Navigation */}
            <nav className={navClass}>
                <div
                    style={{
                        transform: `translateY(${slider * 100}%)`,
                    }}
                    className="absolute top-0 cursor-pointer animate-main rounded-[1.75rem] w-full bg-brand z-2 max-h-13.5 h-13.5"
                />

                {Links.map((e) => (
                    <Link
                        key={e.number}
                        title={e.name}
                        href={e.to}
                        className={navElementClass(e.number)}
                    >
                        {e.icon}

                        {!hide && <span className={labelClass}>{e.name}</span>}
                    </Link>
                ))}
            </nav>

            {/* Help & Logout */}
            <nav className={navClass}>
                <Link
                    title="Get Help"
                    href="/guide"
                    className={navElementClass(-1)}
                >
                    <ChatRoundQuestionMarkIcon
                        className={iconClass}
                        size={iconSize}
                    />

                    {!hide && <span className={labelClass}>Help</span>}
                </Link>

                <button
                    type="button"
                    title="Logout"
                    onClick={() => Logout(router, "current")}
                    style={{
                        font: "inherit",
                        textAlign: "left",
                    }}
                    className={`${navElementClass(-1)} appearance-none border-0 bg-transparent hover:text-status-error-subtle-text-text hover:bg-status-error-subtle/20`}
                >
                    <LogoutIcon className={iconClass} size={iconSize} />

                    {!hide && <span className={labelClass}>Logout</span>}
                </button>
            </nav>
        </aside>
    );
};

export default Sidebar;
