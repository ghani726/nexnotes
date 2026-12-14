// "use server";

import api from "@/config/api";

export const Login_Action = async (newData: object) =>
    (await api.post("/auth/login", newData)).data;

export const Register_Action = async (newData: object) =>
    (await api.post("/auth/register", newData)).data;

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

    return data;
};

export const Auth_Me_Action = async () =>
    (await api.get("/auth/me")).data;
