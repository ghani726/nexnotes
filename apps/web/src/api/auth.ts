// "use server";

import api from "@/config/api";

export const Login_Action = async (newData: object) =>
    await api.post("/auth/login", newData);

export const Register_Action = async (newData: object) =>
    await api.post("/auth/register", newData);

export const Google_Action = async (code: string) =>
    await api.post(
        "/auth/google",
        {
            code,
        },
        {
            headers: {
                "X-Requested-With": "XmlHttpRequest",
            },
        },
    );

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

export const Auth_Me_Action = async (sessionToken: string) =>
    await api.get("/auth/me", {
        headers: { Cookie: `__Host-nn_session=${sessionToken}` },
    });

export const Verify_Email_Action = async (token: string) =>
    await api.post("/auth/verify-email", { token });

export const Forgot_Password_Action = async (email: string) =>
    await api.post("/auth/forgot-password", { email });

export const Reset_Password_GET_Action = async (token: string) =>
    await api.get(`/auth/reset-password?token=${token}`);

export const Reset_Password_POST_Action = async (
    token: string,
    password: string,
) => await api.post(`/auth/reset-password?token=${token}`, { password });
