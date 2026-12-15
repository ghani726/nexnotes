// "use server";

import api from "@/config/api";

export const Login_Action = async (newData: object) =>
    await api.post("/auth/login", newData);

export const Register_Action = async (newData: object) =>
    await api.post("/auth/register", newData);

export const Logout_Action = async ({
    isSpecific,
    isAll,
    sessionID,
}: {
    isSpecific?: boolean;
    isAll?: boolean;
    sessionID?: string;
}) => {
    const url = isAll
        ? "/auth/logout/all"
        : `/auth/logout?type=${isSpecific ? "specific" : "current"}`;

    return await api.post(url, {
        ...(isSpecific && { sessionID }),
    });
};

export const Verify_Email_Action = async (token: string) =>
    await api.post("/auth/verify-email", { token });
