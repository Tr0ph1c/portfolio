import { useEffect, useState } from "react";

export default function useNavVisibility() {
    const [isNavVisible, setIsNavVisible] = useState(true);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const updateNavVisibility = () => {
            const currentScrollY = window.scrollY;
            const scrollDifference = currentScrollY - lastScrollY;

            if (currentScrollY <= 10) {
                setIsNavVisible(true);
                lastScrollY = currentScrollY;
            } else if (Math.abs(scrollDifference) > 4) {
                setIsNavVisible(scrollDifference < 0);
                lastScrollY = currentScrollY;
            }
        };

        window.addEventListener("scroll", updateNavVisibility, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", updateNavVisibility);
        };
    }, []);

    return isNavVisible;
}