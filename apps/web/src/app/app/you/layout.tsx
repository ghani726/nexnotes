"use client";

import { ArrowLeftIcon } from "@solar-icons/react/linear";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";

const YouLayout = ({ children }: { children: ReactNode }) => {
    const router = useRouter();
    const path = usePathname();
    const [isMainPage, setIsMainPage] = useState(true);
    const [pageName, setPageName] = useState("");

    useEffect(() => {
        if (path === "/app/you" || path === "/app/you/") setIsMainPage(true);
        else {
            setIsMainPage(false);
            if (path.startsWith("/app/you/info")) setPageName("Personal Info");
            else if (path.startsWith("/app/you/security"))
                setPageName("Sign-in & Security");
            else if (path.startsWith("/app/you/sessions"))
                setPageName("Sessions & Devices");
            else if (path.startsWith("/app/you/preferences"))
                setPageName("Preferences");
            else if (path.startsWith("/app/you/data"))
                setPageName("Data & Account");
        }
    }, [path]);
    return (
        <>
            {isMainPage ? (
                children
            ) : (
                <div className="fixed inset-0 z-5 flex h-dvh w-full overflow-hidden bg-background">
                    {/* Header */}
                    <div className="absolute top-0 bg-linear-to-b from-white dark:from-black to-transparent ms:from-transparent dark:ms:from-transparent flex justify-between gap-xs p-xs items-center w-full">
                        <div className="flex justify-center items-center gap-xs">
                            <button
                                onClick={() => router.replace("/app/you")}
                                className="border-main bg-surface hover:bg-neutral-hover p-xs rounded-full cursor-pointer animate-main active:scale-95 shadow-small"
                            >
                                <ArrowLeftIcon></ArrowLeftIcon>
                            </button>
                            <h2 className="border-main bg-surface px-lg py-sm rounded-full text-h3 text-brand shadow-small line-clamp-1 wrap-anywhere">
                                {pageName}
                            </h2>
                        </div>
                    </div>
                    <main className="flex-1 min-h-0 h-full w-full overflow-y-auto">
                        <div className="animate-main w-full mx-auto lg:max-w-7/10 p-md md:p-lg pt-7xl md:pt-7xl">
                            {children}
                        </div>
                    </main>
                </div>
            )}
        </>
    );
};

export default YouLayout;
