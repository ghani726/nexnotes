import Button from "@/components/common/Button";
import ThemeSwitcher from "@/components/web/ThemeSwitcher";
import { Widget3Icon } from "@solar-icons/react/linear";
// import { useState } from "react";

const Header = () => {
    // const [isMenuShown, setIsMenuShown] = useState(false)
    return (
        <header className="fixed top-0 left-0 w-full p-md sm:px-btn-lg md:px-btn-xl lg:px-btn-4xl">
            <div className="p-sm w-full flex rounded-full justify-between items-center gap-md h-16 max-h-16 bg-surface shadow-medium border-main">
                <h3 className="text-brand text-h3 px-btn-sm">
                    Nex
                    <span className="text-primary-text">Notes</span>
                </h3>
                <div className="flex justify-center items-center gap-2xs sm:gap-0">
                    <div className="hidden ms:flex">
                        <ThemeSwitcher></ThemeSwitcher>
                    </div>
                    <Button
                        href={"/auth/login"}
                        className="hidden sm:flex hover:bg-transparent bg-transparent"
                        size="sm"
                        intent="SECONDARY"
                    >
                        Sign in
                    </Button>
                    <Button
                        href={"/auth/register"}
                        className="hidden sm:flex"
                        size="sm"
                        intent="PRIMARY"
                    >
                        Get Started
                    </Button>
                    <Button
                        isSquare={true}
                        size="sm"
                        className="sm:hidden h-10"
                        intent="SECONDARY"
                    >
                        <Widget3Icon size={20}></Widget3Icon>
                    </Button>
                </div>
            </div>
        </header>
    );
};

export default Header;
