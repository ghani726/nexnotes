// "use server";

import api from "@/config/api";
import { redirect } from "next/navigation";

export const Login_Action = async (newData: object) =>
    (await api.post("/auth/login", newData)).data;

export const Register_Action = async (newData: object) =>
    (await api.post("/auth/register", newData)).data;

export const Refresh_Action = async (
    includeUser: boolean = false,
    rotateRefreshToken: boolean = true,
) => {
    const url = `/auth/refresh?includeUser=${includeUser}&rotateRefreshToken=${rotateRefreshToken}`;
    return (await api.post(url)).data;
};

export const Logout_Action = async ({
    token,
    isSpecific,
    isAll,
    sessionID,
}: {
    token: string;
    isSpecific?: boolean;
    isAll?: boolean;
    sessionID?: string;
}) => {

    const url = isAll
        ? "/auth/logout/all"
        : `/auth/logout?type=${isSpecific ? "specific" : "current"}`;

    const { data } = await api.post(url, {
        token: token,
        ...(isSpecific && { sessionID }),
    });

    if (data.success && (!isSpecific || isAll)) {
        // cookieStore.delete("token");
        redirect("/login");
    }
    return data;
};

export const Verify_Token_Action = async (token: string) =>
    (await api.post("/auth/verify", { token: token })).data;
