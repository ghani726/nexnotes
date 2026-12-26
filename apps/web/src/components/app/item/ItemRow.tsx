import { ItemContext } from "@/components/app/item/ItemContext";
import { Icon } from "@solar-icons/react/lib/types";
import { AltArrowRightIcon } from "@solar-icons/react/linear";
import Link from "next/link";
import { ReactNode, useContext } from "react";

const ItemRow = ({
    Icon,
    title,
    description,
    className,
    href,
    onClick,
    children,
}: {
    Icon?: Icon;
    title: string;
    description?: string;
    className?: string;
    href?: string;
    onClick?: () => void;
    children?: ReactNode;
}) => {
    const GroupProperties = useContext(ItemContext);
    const rowClass = `w-full min-h-14 bg-surface hover:bg-brand-hover/10 
        flex justify-between items-center 
        px-md py-sm gap-md animate-main 
        hover:rounded-3xl active:bg-brand/15
        first:rounded-t-3xl last:rounded-b-3xl
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand focus-visible:rounded-3xl ${GroupProperties.className} ${className}`;

    const content = (
        <>
            <div className="w-full flex justify-start items-center gap-md">
                {Icon && (
                    <div
                        className={`w-10 h-10 aspect-square rounded-full bg-brand/10 ${GroupProperties.hideIconBg && "bg-transparent! text-primary-text"} flex justify-center items-center shrink-0 text-brand`}
                    >
                        <Icon></Icon>
                    </div>
                )}
                <div className="flex flex-col justify-between items-start">
                    <p className="text-body-md">{title}</p>
                    {description && (
                        <span className="text-body-sm text-secondary-text">
                            {description}
                        </span>
                    )}
                </div>
            </div>
                {href && (
                    <div>
                        <AltArrowRightIcon size={20}></AltArrowRightIcon>
                    </div>
                )}
            {children && children}
        </>
    );

    return href ? (
        <Link href={href} className={rowClass}>
            {content}
        </Link>
    ) : (
        <button onClick={onClick} className={rowClass}>
            {content}
        </button>
    );
};

export default ItemRow;
