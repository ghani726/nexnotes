"use client";

import {
    useEffect,
    useId,
    useRef,
    useState,
    type PointerEvent,
    type TransitionEvent,
    type ReactNode,
} from "react";
import { CloseIcon } from "@solar-icons/react/linear/close";
import Button from "@/components/common/Button";

interface ResponsiveDrawerProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    header?: {
        hide?: boolean;
        hideOnDesktop?: boolean;
        hideOnMobile?: boolean;
        hideTitle?: boolean;
        hideClose?: boolean;
    };
}

// Upward drag resistance
const dampen = (value: number) => Math.max(0, 8 * (Math.log(value + 1) - 2));

const Drawer = ({
    open,
    onClose,
    title,
    children,
    header,
}: ResponsiveDrawerProps) => {
    const titleId = useId();
    const drawerRef = useRef<HTMLDivElement>(null);

    const [dragY, setDragY] = useState(0);
    const [extension, setExtension] = useState(0);
    const [baseHeight, setBaseHeight] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isReturning, setIsReturning] = useState(false);

    const startY = useRef(0);
    const startTime = useRef(0);
    const startHeight = useRef(0);
    const dragging = useRef(false);
    const extensionRef = useRef(0);

    const updateExtension = (value: number) => {
        extensionRef.current = value;
        setExtension(value);
    };

    // Reset gesture state
    useEffect(() => {
        dragging.current = false;
        extensionRef.current = 0;

        setDragY(0);
        setExtension(0);
        setBaseHeight(null);
        setIsDragging(false);
        setIsReturning(false);
    }, [open]);

    // Lock background scrolling
    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [open]);

    // Close drawer
    const closeDrawer = () => {
        dragging.current = false;
        extensionRef.current = 0;

        setDragY(0);
        setExtension(0);
        setBaseHeight(null);
        setIsDragging(false);
        setIsReturning(false);

        onClose();
    };

    // Escape key
    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeDrawer();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open, onClose]);

    // Start dragging
    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (event.button !== 0) return;

        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);

        startY.current = event.clientY;
        startTime.current = performance.now();

        startHeight.current =
            drawerRef.current?.getBoundingClientRect().height ?? 0;

        dragging.current = true;

        setBaseHeight(startHeight.current);
        setDragY(0);
        updateExtension(0);
        setIsReturning(false);
        setIsDragging(true);
    };

    // Follow finger movement
    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (!dragging.current) return;

        const delta = event.clientY - startY.current;

        if (delta < 0) {
            // Expand upward with resistance
            const maxHeight = window.innerHeight * 0.9;
            const available = Math.max(0, maxHeight - startHeight.current);

            updateExtension(Math.min(dampen(-delta), available));

            setDragY(0);
        } else {
            // Follow downward movement directly
            updateExtension(0);
            setDragY(delta);
        }
    };

    // Release drag
    const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
        if (!dragging.current) return;

        const distance = event.clientY - startY.current;
        const elapsed = Math.max(1, performance.now() - startTime.current);

        const velocity = distance / elapsed;
        const height =
            drawerRef.current?.offsetHeight ?? window.innerHeight * 0.8;

        const threshold = Math.min(160, Math.max(100, height * 0.22));

        const wasExtended = extensionRef.current > 0;

        dragging.current = false;
        setIsDragging(false);

        // Dismiss on sufficient downward movement
        if (distance > threshold || (distance > 50 && velocity > 0.85)) {
            closeDrawer();
            return;
        }

        // Smoothly return to original position
        setDragY(0);
        updateExtension(0);

        if (wasExtended) {
            setIsReturning(true);
        } else {
            setBaseHeight(null);
        }
    };

    // Cancel interrupted gesture
    const handlePointerCancel = () => {
        if (!dragging.current) return;

        const wasExtended = extensionRef.current > 0;

        dragging.current = false;
        setIsDragging(false);
        setDragY(0);
        updateExtension(0);

        setIsReturning(wasExtended);

        if (!wasExtended) {
            setBaseHeight(null);
        }
    };

    // Release temporary height after snap-back
    const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
        if (
            event.target === event.currentTarget &&
            event.propertyName === "height" &&
            isReturning &&
            !isDragging
        ) {
            setBaseHeight(null);
            setIsReturning(false);
        }
    };

    const transition = isDragging
        ? "transition-none"
        : `transition-[transform,opacity,height] duration-500 ${
              isReturning
                  ? "ease-[cubic-bezier(0.4,0,0.2,1)]"
                  : "ease-[cubic-bezier(0.22,1,0.36,1)]"
          } motion-reduce:transition-none`;

    return (
        <div
            aria-hidden={!open}
            inert={!open}
            className={`fixed inset-0 z-50 flex items-end justify-center md:items-center ${
                open ? "pointer-events-auto" : "pointer-events-none"
            }`}
        >
            {/* Backdrop */}
            <button
                type="button"
                tabIndex={-1}
                aria-label="Close dialog"
                onClick={closeDrawer}
                className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ${
                    open ? "opacity-100" : "opacity-0"
                } motion-reduce:transition-none`}
            />

            {/* Drawer / Modal */}
            <div
                ref={drawerRef}
                role="dialog"
                aria-modal={open}
                aria-labelledby={titleId}
                onTransitionEnd={handleTransitionEnd}
                className={`
                    relative z-10 flex w-full max-h-[90dvh] flex-col
                    overflow-hidden rounded-t-4xl bg-background shadow-medium
                    pb-[env(safe-area-inset-bottom)]

                    md:max-h-[85vh] md:max-w-lg md:rounded-4xl

                    [--drawer-closed-y:110%]
                    md:[--drawer-closed-y:24px]

                    [--drawer-closed-scale:1]
                    md:[--drawer-closed-scale:0.96]

                    ${transition}
                    ${open ? "opacity-100" : "opacity-0"}
                `}
                style={{
                    transform: open
                        ? `translate3d(0, ${dragY}px, 0)`
                        : "translate3d(0, var(--drawer-closed-y), 0) scale(var(--drawer-closed-scale))",

                    height:
                        baseHeight !== null
                            ? `${baseHeight + extension}px`
                            : undefined,
                }}
            >
                {/* Drag Handle */}
                <div
                    className="flex shrink-0 justify-center py-xs md:hidden"
                    aria-hidden="true"
                >
                    <div
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerCancel}
                        className="flex h-4 w-16 touch-none cursor-grab items-center justify-center rounded-full active:cursor-grabbing"
                    >
                        <span
                            className={`h-1 w-10 rounded-full bg-neutral-hover transition-all duration-200 ${
                                isDragging ? "w-14" : ""
                            }`}
                        />
                    </div>
                </div>

                {/* Header */}
                <div
                    className={`${header?.hide ? "hidden" : header?.hideOnMobile ? "hidden md:flex" : header?.hideOnDesktop ? "flex md:hidden" : "flex"} absolute top-lg left-0 px-md md:px-lg justify-between gap-xs items-center w-full`}
                >
                    <h2
                        className={`border-main bg-surface px-lg py-xs rounded-full text-h3 text-brand shadow-small line-clamp-1 wrap-anywhere ${header?.hideTitle && "hidden"}`}
                    >
                        {title}
                    </h2>

                    <Button
                        type="Secondary"
                        size="NULL"
                        onClick={closeDrawer}
                        className={`border-main bg-surface hover:bg-neutral-hover p-sm rounded-full cursor-pointer animate-main active:scale-95 shadow-small ${header?.hideClose && "hidden"}`}
                    >
                        <CloseIcon></CloseIcon>
                    </Button>
                </div>

                {/* Content */}
                <div
                    className={`${header?.hide ? "pt-auto" : header?.hideOnMobile ? "pt-auto md:py-8xl" : header?.hideOnDesktop ? "pt-14 md:pt-auto" : "pt-14 md:py-8xl"} min-h-0 flex-1 overflow-y-auto overscroll-contain p-md md:p-lg`}
                >
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Drawer;
