import { ItemContext } from "@/components/app/item/ItemContext";
import { ReactNode } from "react";

const ItemGroup = ({
    title,
    description,
    hideIconBg,
    className,
    childClassName,
    children,
}: {
    title?: string;
    description?: string;
    hideIconBg?: boolean;
    className?: string;
    childClassName?: string;
    children: ReactNode;
}) => {
    return (
        <ItemContext.Provider
            value={{ className: childClassName, hideIconBg: hideIconBg }}
        >
            <div className={`flex flex-col w-full gap-md ${className}`}>
                {title && (
                    <div className="pl-xs">
                        <h2 className="text-body-md">{title}</h2>
                        {description && (
                            <p className="text-body-sm text-secondary-text">
                                {description}
                            </p>
                        )}
                    </div>
                )}
                <div className="flex flex-col rounded-3xl w-full overflow-hidden gap-0.5">
                    {children}
                </div>
            </div>
        </ItemContext.Provider>
    );
};

export default ItemGroup;
