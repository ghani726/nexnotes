import { useEffect, useState } from "react";

type Breakpoint = "sm" | "md" | "lg" | "xl";

const breakpoints = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
};

const useMediaQuery = (
    value: Breakpoint = "md",
    direction: "min" | "max" = "min",
) => {
    const [matches, setMatches] = useState(false);

    const query = `(${direction}-width: ${
        breakpoints[value] - (direction === "max" ? 1 : 0)
    }px)`;

    useEffect(() => {
        const media = window.matchMedia(query);
        const update = () => setMatches(media.matches);

        update();
        media.addEventListener("change", update);

        return () => media.removeEventListener("change", update);
    }, [query]);

    return matches;
};

export default useMediaQuery;
