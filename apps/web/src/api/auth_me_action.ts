"use server";

import api from "@/config/api";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const Auth_Me_Action = async () => {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("__Host-nn_session")?.value;

    // 1. If no token is found, redirect to login
    if (
        !sessionToken ||
        typeof sessionToken !== "string" ||
        !sessionToken.includes(".")
    )
        redirect("/auth/login");
    const parts = sessionToken.split(".");

    // 2. If the token does not has 2 parts, redirect to login
    if (parts.length !== 2) redirect("/auth/login");

    const [sessionID, token] = parts;

    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const hexRegex = /^[0-9a-fA-F]+$/;

    // 3. If the sessionID or token is invalid, throw error
    if (
        !uuidRegex.test(sessionID) ||
        !hexRegex.test(token) ||
        token.length !== 128
    )
        redirect("/auth/login");

    // 4. Make the API call
    const res = await api.get("/auth/me", {
        headers: { Cookie: `__Host-nn_session=${sessionToken}` },
    });

    // 5. If not success, redirect to login
    if (!res.data.success) redirect("/auth/login");

    // 6. Find the rotated session cookie
    const setCookieHeaders = res.headers["set-cookie"] ?? [];
    const sessionCookieHeader = setCookieHeaders.find((header) =>
        header.startsWith("__Host-nn_session="),
    );

    // 7. If cookie was found, then set it to browser
    if (sessionCookieHeader) {
        // 7.1 Fnd desired cookie
        const desiredCookie = sessionCookieHeader
            ?.split(";")?.[0]
            ?.split("=")?.[1];

        const newParts = desiredCookie.split(".");

        // 7.2 If the token does not has 2 parts, redirect to login
        if (newParts.length !== 2) redirect("/auth/login");

        const [newSessionID, newToken] = newParts;

        // 7.3 If the sessionID or token is invalid, redirect to login
        if (
            !uuidRegex.test(newSessionID) ||
            !hexRegex.test(newToken) ||
            newToken.length !== 128
        )
            redirect("/auth/login");

        // 7.4. Update browser cookie
        cookieStore.set("__Host-nn_session", desiredCookie, {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            path: "/",
            maxAge: 30 * 24 * 60 * 60,
        });
    }

    // 8. Return data
    return res.data;
};
