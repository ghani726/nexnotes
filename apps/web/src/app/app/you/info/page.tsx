"use client";

import Button from "@/components/common/Button";
import Drawer from "@/components/common/Drawer";
import useDataStore from "@/stores/useDataStore";
import {
    CameraIcon,
    UserCircleIcon,
    MentionCircleIcon,
    LetterIcon,
} from "@solar-icons/react/linear";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const page = () => {
    const user = useDataStore((state) => state.user);
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(0);
    const [imageError, setImageError] = useState(false);

    const showDrawer = (n: number) => {
        console.log("SSS" + n);

        setSelected(n);
        setOpen(true);
    };

    const title =
        selected === 0
            ? "Avatar"
            : selected === 1
              ? "Name"
              : selected === 2
                ? "Email"
                : "Username";

    return (
        <div className="flex flex-col w-full gap-2xs">
            <div className="flex flex-col rounded-3xl w-full overflow-hidden gap-0.5">
                <Link
                    href={"/app/you/info"}
                    onClick={() => showDrawer(0)}
                    className="w-full bg-surface flex justify-start items-center px-md py-sm gap-md animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl active:bg-brand/15"
                >
                    <div className="flex justify-between items-center w-full">
                        <div className="flex justify-center items-center gap-md">
                            <div className="w-10 h-10 aspect-square rounded-full bg-brand/10 flex justify-center items-center shrink-0 text-brand">
                                <CameraIcon></CameraIcon>
                            </div>
                            <p className="text-body-md">Avatar</p>
                        </div>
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
                    </div>
                </Link>
                <Link
                    href={"/app/you/info"}
                    onClick={() => showDrawer(1)}
                    className="w-full bg-surface flex justify-start items-center px-md py-sm gap-md animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl active:bg-brand/15"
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
                    onClick={() => showDrawer(2)}
                    className="w-full bg-surface flex justify-start items-center px-md py-sm gap-md animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl active:bg-brand/15"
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
                    onClick={() => showDrawer(3)}
                    className="w-full bg-surface flex justify-start items-center px-md py-sm gap-md animate-main hover:bg-brand-hover/10 hover:rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl active:bg-brand/15"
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
            <Drawer
                open={open}
                onClose={() => setOpen(false)}
                title={title}
                header={{ hideOnMobile: true }}
            >
                {selected === 0 && (
                    <div className="w-full flex flex-col justify-center items-center gap-md">
                        <div className="relative w-32 aspect-square rounded-full bg-brand text-h2 text-contrast flex justify-center items-center shrink-0 overflow-hidden">
                            {user?.avatarSource !== "AUTO" &&
                            typeof user?.avatarUrl === "string" &&
                            user?.avatarUrl &&
                            !imageError ? (
                                <Image
                                    src={user?.avatarUrl ?? null}
                                    alt={`${user?.fullName}'s avatar`}
                                    sizes="128px"
                                    fill
                                    className="object-cover w-full h-full"
                                    onError={() => setImageError(true)}
                                    unoptimized
                                />
                            ) : (
                                user?.fullName?.[0]
                            )}
                        </div>
                        <div className="flex justify-center items-center w-full gap-md">
                            <Button
                                intent="SECONDARY"
                                className="w-full shrink md:w-auto"
                            >
                                Remove
                            </Button>
                            <Button className="w-full shrink md:w-auto">
                                Change
                            </Button>
                        </div>
                    </div>
                )}
            </Drawer>
        </div>
    );
};

export default page;
