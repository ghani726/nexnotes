"use client";

import ItemGroup from "@/components/app/item/ItemGroup";
import ItemRow from "@/components/app/item/ItemRow";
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
        <div className="flex flex-col items-center justify-start gap-md">
            {/* User Bar */}
            <Link
                href={"/app/you/info"}
                className="flex justify-start items-center p-md rounded-3xl gap-md bg-surface w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl active:bg-brand/15 animate-main"
            >
                <div className="relative w-14 aspect-square rounded-full bg-brand text-h2 text-contrast flex justify-center items-center shrink-0 overflow-hidden">
                    {user?.avatarSource !== "AUTO" &&
                    typeof user?.avatarUrl === "string" &&
                    user?.avatarUrl &&
                    !imageError ? (
                        <Image
                            src={user?.avatarUrl ?? null}
                            alt={`${user?.fullName}'s avatar`}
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
            <ItemGroup title="More Features" className="md:hidden">
                <ItemRow
                    title="Trash"
                    description="Deleted Notes"
                    Icon={TrashBinTrashIcon}
                    href="/app/trash"
                ></ItemRow>
                <ItemRow
                    title="Archived"
                    description="Archived Notes"
                    Icon={ArchiveDownMinimalisticIcon}
                    href="/app/archived"
                ></ItemRow>
            </ItemGroup>

            {/* Other Settings */}
            <ItemGroup title="Settings">
                <ItemRow
                    title="Personal Information"
                    description="Name, Username, Email"
                    Icon={UserIdIcon}
                    href="/app/you/info"
                ></ItemRow>
                <ItemRow
                    title="Sign-in & Security"
                    description="Password, MFA, Connected Accounts"
                    Icon={ShieldCheckIcon}
                    href="/app/you/security"
                ></ItemRow>
                <ItemRow
                    title="Sessions & Devices"
                    description="Signed-in devices"
                    Icon={MonitorSmartphoneIcon}
                    href="/app/you/sessions"
                ></ItemRow>
                <ItemRow
                    title="Preferences"
                    description="Appearance, Theme & More"
                    Icon={Tuning2Icon}
                    href="/app/you/preferences"
                ></ItemRow>
                <ItemRow
                    title="Data & Account"
                    description="Export data and account deletion"
                    Icon={DatabaseIcon}
                    href="/app/you/data"
                ></ItemRow>
            </ItemGroup>
        </div>
    );
};

export default page;
