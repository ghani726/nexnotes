import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Auth_Me_Action } from "@/api/auth";
import AppShell from "@/components/app/AppShell";

const AppLayout = async ({ children }: { children: ReactNode }) => {
    // 1. Get the cookie
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("__Host-nn_session")?.value;

    // 2. If no token is found, redirect to login
    if (
        !sessionToken ||
        typeof sessionToken !== "string" ||
        !sessionToken.includes(".")
    )
        redirect("/auth/login");

    // 3. If the token does not has 2 parts, redirect to login
    if (sessionToken.split(".").length !== 2) redirect("/auth/login");

    const [sessionID, token] = sessionToken.split(".");

    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const hexRegex = /^[0-9a-fA-F]+$/;

    // 4. If the sessionID or token is invalid, redirect to login
    if (
        !uuidRegex.test(sessionID) ||
        !hexRegex.test(token) ||
        token.length !== 128
    )
        redirect("/auth/login");

    // 5. Make api call
    const { data } = await Auth_Me_Action(sessionToken);

    // 6. If no success, redirect to login
    if (!data.success)
        redirect(
            `/auth/login?message=${encodeURIComponent(data.message ?? "Session expired.")}`,
        );

    return <AppShell user={data.data.user}>{children}</AppShell>
};

export default AppLayout;
