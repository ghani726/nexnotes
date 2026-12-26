import { createContext } from "react";

export const ItemContext = createContext<{
    hideIconBg?: boolean;
    className?: string;
}>({
    hideIconBg: true,
    className: ""
});
