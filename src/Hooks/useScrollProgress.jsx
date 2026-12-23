import { useEffect, useState } from "react";

export default function useScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            setScrollProgress(
                scrollableHeight > 0
                    ? Math.min(window.scrollY / scrollableHeight, 1)
                    : 0
            );
        };

        updateScrollProgress();

        window.addEventListener("scroll", updateScrollProgress, {
            passive: true,
        });

        window.addEventListener("resize", updateScrollProgress);

        return () => {
            window.removeEventListener("scroll", updateScrollProgress);
            window.removeEventListener("resize", updateScrollProgress);
        };
    }, []);

    return scrollProgress;
}