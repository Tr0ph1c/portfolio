import { useEffect } from "react";

export default function useSectionFade() {
    useEffect(() => {
        const sections = document.querySelectorAll("main section");

        const observer = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animate-fade-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.65 },
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);
}