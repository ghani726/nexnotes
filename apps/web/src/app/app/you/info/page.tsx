"use client";

import env from "@/config/env";
import useDataStore from "@/stores/useDataStore";
import {
    CameraIcon,
    UserCircleIcon,
    MentionCircleIcon,
    LetterIcon,
} from "@solar-icons/react/linear";
import Link from "next/link";

const page = () => {
    const user = useDataStore((state) => state.user);
    {
        /* Other Settings */
    }
    return (
        <div className="flex flex-col w-full gap-tight">
            {/* <div className="pl-2">
                <h3 className="text-body-md">Settings</h3>
            </div> */}
            <div className="flex flex-col rounded-3xl w-full overflow-hidden gap-0.5">
                <Link
                    href={"/app/you/info"}
                    className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                >
                    <div className="flex justify-between items-center w-full">
                        <div className="flex justify-center items-center gap-4">
                            <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                                <CameraIcon></CameraIcon>
                            </div>
                            <p className="text-body-md">Profile Picture</p>
                        </div>
                        <div className="flex justify-center items-center h-14 w-14 rounded-full bg-brand text-h3 text-contrast">
                            {user?.avatarUrl ? (
                                <div></div>
                            ) : (
                                user?.fullName?.[0]
                            )}
                        </div>
                    </div>
                </Link>
                <Link
                    href={"/app/you/info"}
                    className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                >
                    <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                        <UserCircleIcon></UserCircleIcon>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-body-md">Name</p>
                        <span className="text-body-sm text-secondary-text">
                            {user?.fullName}
                        </span>
                    </div>
                </Link>
                <Link
                    href={"/app/you/info"}
                    className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                >
                    <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                        <LetterIcon></LetterIcon>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-body-md">Email</p>
                        <span className="text-body-sm text-secondary-text">
                            {user?.email}
                        </span>
                    </div>
                </Link>
                <Link
                    href={"/app/you/info"}
                    className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                >
                    <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                        <MentionCircleIcon></MentionCircleIcon>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-body-md">Username</p>
                        <span className="text-body-sm text-secondary-text">
                            {user?.userName
                                ? user.userName
                                : "No username set yet"}
                        </span>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default page;
