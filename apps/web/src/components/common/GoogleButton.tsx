"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import env from "@/config/env";
import Button from "@/components/common/Button";
import Image from "next/image";
import { redirect, useRouter } from "next/navigation";
import { Google_Action } from "@/api/auth";
import toast from "react-hot-toast";

declare global {
    interface Window {
        google?: {
            accounts: {
                oauth2: {
                    initCodeClient: (config: {
                        client_id: string;
                        scope: string;
                        ux_mode: "popup";
                        callback: (response: {
                            code?: string;
                            error?: string;
                        }) => void;
                        error_callback: (response: { type?: string }) => void;
                    }) => {
                        requestCode: () => void;
                    };
                };
            };
        };
    }
}

export const GoogleButton = () => {
    const clientRef = useRef<{
        requestCode: () => void;
    } | null>(null);

    const router = useRouter();
    const initializeGoogle = () => {
        if (!window.google) return;

        clientRef.current = window.google.accounts.oauth2.initCodeClient({
            client_id: env.Google_Client_ID!,
            scope: "openid email profile",
            ux_mode: "popup",
            callback: async (response) => {
                if (response.error || !response.code) {
                    console.error(
                        "Google authorization failed:",
                        response.error,
                    );
                    return;
                }

                try {
                    const { data } = await Google_Action(response.code);
                    if (data.success) {
                        toast.success(data.message);
                        router.replace("/app");
                    } else toast.error(data.message);
                } catch (error) {
                    console.error("Google authentication failed:", error);
                }
            },

            error_callback: (error) => {
                console.error("Google popup error:", error.type);
            },
        });
    };

    return (
        <>
            <Script
                src="https://accounts.google.com/gsi/client"
                strategy="afterInteractive"
                onReady={initializeGoogle}
                onError={() => {
                    toast.error("Unable to load Google Sign-In.");
                }}
            />

            <Button
                isWidthFull={true}
                intent="SECONDARY"
                variant="OUTLINE"
                onClick={() => clientRef.current?.requestCode()}
                className="text-primary-text border-main"
            >
                <Image
                    src={"/images/Google_Icon_40x41.webp"}
                    alt="Google"
                    sizes="40x41"
                    width={20}
                    height={20}
                ></Image>
                <span>Continue with Google</span>
            </Button>
        </>
    );
};
