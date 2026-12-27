"use client";

import ItemGroup from "@/components/app/item/ItemGroup";
import ItemRow from "@/components/app/item/ItemRow";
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
import { useState } from "react";

const page = () => {
    const user = useDataStore((state) => state.user);
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(0);
    const [imageError, setImageError] = useState(false);

    const showDrawer = (n: number) => {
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
        <>
            <ItemGroup>
                <ItemRow
                    Icon={CameraIcon}
                    title="Avatar"
                    onClick={() => showDrawer(0)}
                    children={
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
                    }
                ></ItemRow>
                <ItemRow
                    Icon={UserCircleIcon}
                    title="Name"
                    description={user?.fullName ?? ""}
                    onClick={() => showDrawer(1)}
                ></ItemRow>
                <ItemRow
                    Icon={LetterIcon}
                    title="Email"
                    description={user?.email}
                    onClick={() => showDrawer(2)}
                ></ItemRow>
                <ItemRow
                    Icon={MentionCircleIcon}
                    title="Username"
                    description={
                        user?.userName ? user.userName : "No username set yet"
                    }
                    onClick={() => showDrawer(3)}
                ></ItemRow>
            </ItemGroup>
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
        </>
    );
};

export default page;
