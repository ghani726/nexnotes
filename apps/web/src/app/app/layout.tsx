    import { ReactNode } from "react";
import { redirect } from "next/navigation";
import AuthProvider from "@/components/app/providers/Auth";
import Sidebar from "@/components/app/navigation/Sidebar";
import Navbar from "@/components/app/navigation/Navbar";
import { Auth_Me_Action } from "@/api/auth_me_action";

const AppLayout = async ({ children }: { children: ReactNode }) => {
    let user = null;

    try {
        const res = await Auth_Me_Action();
        user = res.data.user;
    } catch {
        redirect("/auth/login");
    }

    return (
        <AuthProvider user={user}>
            <div className="flex h-dvh w-full">
                <Sidebar></Sidebar>
                {/* Main Content */}
                <main className="flex-1 overflow-y-auto p-6">{children}</main>
                <Navbar></Navbar>
            </div>
        </AuthProvider>
    );
};

export default AppLayout;
