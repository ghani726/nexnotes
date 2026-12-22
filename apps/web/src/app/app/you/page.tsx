"use client";

import env from "@/config/env";
import useDataStore from "@/stores/useDataStore";
import {
    TrashBinTrashIcon,
    ArchiveDownMinimalisticIcon,
    UserIdIcon,
    ShieldCheckIcon,
    MonitorSmartphoneIcon,
    Tuning2Icon,
    DatabaseIcon,
} from "@solar-icons/react/linear";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const page = () => {
    const user = useDataStore((state) => state.user);
    const [imageError, setImageError] = useState(false);
    return (
        <div className="flex flex-col items-center justify-start gap-normal">
            {/* User Bar */}
            <Link
                href={"/app/you/info"}
                className="flex justify-start items-center p-4 rounded-3xl gap-normal bg-surface w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15 animate-main"
            >
                <div className="relative w-14 aspect-square rounded-full bg-brand text-h2 text-contrast flex justify-center items-center shrink-0 overflow-hidden">
                    {user?.avatarSource !== "AUTO" &&
                    typeof user?.avatarUrl === "string" &&
                    user?.avatarUrl &&
                    !imageError ? (
                        <Image
                            src={user?.avatarUrl ?? null}
                            alt={`${user?.fullName}'s profile picture`}
                            sizes="56px"
                            fill
                            className="object-cover w-full h-full"
                            onError={() => setImageError(true)}
                            unoptimized
                        />
                    ) : (
                        user?.fullName?.[0]
                    )}
                </div>
                <div className="flex flex-col">
                    <h4 className="text-h4 leading-[1.1]">{user?.fullName}</h4>
                    <span className="text-body-sm text-secondary-text">
                        {user?.email}
                    </span>
                </div>
            </Link>

            {/* The features not visible in Navbar on mobile devices, ONLY FOR MOBILE */}
            <div className="flex flex-col w-full gap-tight md:hidden">
                <div className="pl-2">
                    <h3 className="text-body-md">More Features</h3>
                </div>
                <div className="flex flex-col rounded-3xl w-full overflow-hidden gap-0.5">
                    <Link
                        href={"/app/trash"}
                        className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                    >
                        <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                            <TrashBinTrashIcon></TrashBinTrashIcon>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-body-md">Trash</p>
                            <span className="text-body-sm text-secondary-text">
                                Deleted Notes
                            </span>
                        </div>
                    </Link>
                    <Link
                        href={"/app/archived"}
                        className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                    >
                        <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                            <ArchiveDownMinimalisticIcon></ArchiveDownMinimalisticIcon>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-body-md">Archived</p>
                            <span className="text-body-sm text-secondary-text">
                                Archived Notes
                            </span>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Other Settings */}
            <div className="flex flex-col w-full gap-tight">
                <div className="pl-2">
                    <h3 className="text-body-md">Settings</h3>
                </div>
                <div className="flex flex-col rounded-3xl w-full overflow-hidden gap-0.5">
                    <Link
                        href={"/app/you/info"}
                        className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                    >
                        <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                            <UserIdIcon></UserIdIcon>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-body-md">Personal Information</p>
                            <span className="text-body-sm text-secondary-text">
                                Name, Username, Email
                            </span>
                        </div>
                    </Link>
                    <Link
                        href={"/app/you/security"}
                        className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                    >
                        <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                            <ShieldCheckIcon></ShieldCheckIcon>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-body-md">Sign-in & Security</p>
                            <span className="text-body-sm text-secondary-text">
                                Password, MFA, Connected Accounts
                            </span>
                        </div>
                    </Link>
                    <Link
                        href={"/app/you/sessions"}
                        className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                    >
                        <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                            <MonitorSmartphoneIcon></MonitorSmartphoneIcon>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-body-md">Sessions & Devices</p>
                            <span className="text-body-sm text-secondary-text">
                                Signed-in devices
                            </span>
                        </div>
                    </Link>
                    <Link
                        href={"/app/you/preferences"}
                        className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                    >
                        <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                            <Tuning2Icon></Tuning2Icon>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-body-md">Preferences</p>
                            <span className="text-body-sm text-secondary-text">
                                Appearance, Theme & More
                            </span>
                        </div>
                    </Link>
                    <Link
                        href={"/app/you/data"}
                        className="w-full bg-surface flex justify-start items-center px-4 py-3 gap-4 animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl     active:bg-brand/15"
                    >
                        <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                            <DatabaseIcon></DatabaseIcon>
                        </div>
                        <div className="flex flex-col">
                            <p className="text-body-md">Data & Account</p>
                            <span className="text-body-sm text-secondary-text">
                                Export data and account deletion
                            </span>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default page;
