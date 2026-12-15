import { Logout_Action } from "@/api/auth";
import { AUTH_CHANNEL_NAME, type AuthMessage } from "@/config/auth";
import useDataStore from "@/stores/useDataStore";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const Logout = async (
    router: AppRouterInstance,
    callServer: boolean = false,
    isSpecific: boolean = false,
    isAll: boolean = false,
    sessionID?: string,
) => {
    if (isSpecific && isAll)
        return "Choose either specific logout or logout all.";

    if ((isSpecific || isAll) && !callServer)
        return "Specific and all-session logout require a server call.";

    if (isSpecific && !sessionID)
        return "Session ID is required for specific logout.";

    if (callServer) {
        const { data } = await Logout_Action({
            isSpecific,
            isAll,
            sessionID,
        });
        if (data.success && isSpecific) return data;
    }

    const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);

    useDataStore.getState().logout();

    channel.postMessage({
        type: "LOGOUT",
    } satisfies AuthMessage);

    router.replace("/auth/login");
};

export default Logout;
