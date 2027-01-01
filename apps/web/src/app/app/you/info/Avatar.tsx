import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import useDataStore from "@/stores/useDataStore";
import { LinkIcon } from "@solar-icons/react/linear";
import Image from "next/image";
import { useState } from "react";

const AvatarModal = () => {
    const user = useDataStore((state) => state.user);
    const [imageError, setImageError] = useState(false);
    const [url, setURL] = useState("");
    const imageUrlRegex =
        /^https:\/\/(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}(?::\d{1,5})?(?:[/?#][^\s]*)?$/i;

    return (
        <div className="w-full flex flex-col justify-center items-center gap-md">
            {/* Image */}
            <div className="relative w-32 aspect-square rounded-full bg-brand text-h2 text-contrast flex justify-center items-center shrink-0 overflow-hidden text-6xl">
                {user?.avatarSource !== "AUTO" &&
                typeof user?.avatarUrl === "string" &&
                user?.avatarUrl &&
                !imageError ? (
                    <Image
                        src={
                            imageUrlRegex.test(url)
                                ? url
                                : (user?.avatarUrl ?? null)
                        }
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
            {/* Content */}

            <Input
                label="Image URL"
                value={url}
                setValue={setURL}
                Icon={LinkIcon}
                className="w-full"
                error={
                    !imageUrlRegex.test(url) && url.trim()
                        ? "Please enter a valid image url"
                        : ""
                }
                helperText="Paste a publicly accessible image URL to set as your avatar."
            ></Input>

            {/* Buttons */}
            <div className="flex flex-col-reverse ms:flex-row justify-center items-center w-full gap-sm">
                {user?.avatarSource !== "AUTO" && (
                    <Button
                        intent="SECONDARY"
                        className="w-full shrink md:w-auto"
                    >
                        Remove avatar
                    </Button>
                )}
                <Button className="w-full shrink md:w-auto">
                    Save Changes
                </Button>
            </div>
        </div>
    );
};

export default AvatarModal;
