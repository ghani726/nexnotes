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
                <div
                    className="fixed inset-0 z-5 flex h-dvh w-full overflow-hidden bg-background"
                >
                    {/* Header */}
                    <div className="absolute top-0 bg-linear-to-b from-white dark:from-black to-transparent ms:from-transparent dark:ms:from-transparent flex ms:border-none dark:border-emerald-800 justify-between gap-2 p-3 items-center w-full">
                        <div className="flex justify-center items-center gap-2">
                            <button
                                onClick={() => router.replace("/app/you")}
                                className="hover:text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-950 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800  p-3 rounded-full cursor-pointer duration-300 ease-in-out shadow-small"
                            >
                                <ArrowLeftIcon></ArrowLeftIcon>
                            </button>
                            <h2 className="border-main bg-surface px-6 py-2 rounded-full text-h3 text-brand shadow-small line-clamp-1 wrap-anywhere">
                                {pageName}
                            </h2>
                        </div>
                    </div>
                    {/* <div className="w-full h-full justify-start items-center gap-4 flex flex-col px-4 py-20 ms:px-6 ms:pb-6 overflow-auto">
                        {children}
                    </div> */}
                    <main className="flex justify-center w-full min-h-dvh overflow-y-auto">
                        <div className="w-full lg:max-w-7/10 px-4 md:px-6 py-18 pb-4!">
                            {children}
                        </div>
                    </main>
                </div>
            )}
        </>
    );
};

export default YouLayout;
