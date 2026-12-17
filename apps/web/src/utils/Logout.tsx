import { Logout_Action } from "@/api/auth";
import { AUTH_CHANNEL_NAME, type AuthMessage } from "@/config/auth";
import useDataStore from "@/stores/useDataStore";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import toast from "react-hot-toast";

const Logout = async (
    router: AppRouterInstance,
    type: "all" | "specific" | "current" = "current",
    sessionID?: string,
) => {
    // 1. If type is specific and no session id provided, ask them to do it,
    if (type === "specific" && !sessionID) return "Session ID is required";

    // 2. Make API call
    const { data } = await Logout_Action({
        type,
        sessionID,
    });

    // 3. If success and type is 'specific', return the success toast
    if (data.success && type === "specific")
        return toast.success("Signed out successfully from that device.");
    // 4. If success and type is not 'specific', show the success toast
    else if ((data.success && type === "all") || type === "current")
        toast.success(data.message);
    // 5. Else return error toast
    else return toast.error(data.message);

    // 6. Remove data from Zustand store
    useDataStore.getState().logout();

    // 7. Share a message to all other tabs to logout
    const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
    channel.postMessage({
        type: "LOGOUT",
    } satisfies AuthMessage);

    // 8. Redirect to login
    router.replace("/auth/login");
};

export default Logout;
