import type { Metadata } from "next";
import "./globals.css";
import ToastProvider from "@/components/common/ToastProvider";
import env from "@/config/env";
import { cookies } from "next/headers";

export const metadata: Metadata = {
    metadataBase: new URL(env.Frontend_URL),
    title: {
        default: "NexNotes - A Notes App",
        template: "%s | NexNotes",
    },
    description: "An all in one platform to manage and shares notes on the go.",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        title: "NexNotes | A Notes App ",
        description:
            "Explore our app to how to manage your notes and tasks efficiently.",
    },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
    const cookieStore = await cookies()
    const theme = cookieStore.get("theme")?.value ?? "system"

    return (
        <html
            lang="en"
            className={`h-full antialiased`}
            data-theme={theme}
        >
            <body className="min-h-full w-full bg-background text-primary-text max-w-full flex flex-col">
                {children}

                <ToastProvider></ToastProvider>
            </body>
        </html>
    );
}
