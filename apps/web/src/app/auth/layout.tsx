import { ReactNode } from "react";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";

const AuthLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="flex overflow-auto justify-center items-center w-full min-h-dvh h-auto py-5xl">
            <div className="fixed py-sm w-full left-0 top-0 flex justify-center items-center z-0">
                <ThemeSwitcher></ThemeSwitcher>
            </div>
            <div className="bg-surface shadow-medium animate-main h-auto min-w-80 max-w-9/10 w-9/10 ms:w-auto ms:max-w-130 lg:max-w-140 ms:min-w-112  p-lg md:p-xl rounded-5xl flex flex-col justify-center items-center gap-lg z-5 border-main">
                {children}
            </div>
        </div>
    );
};

export default AuthLayout;
