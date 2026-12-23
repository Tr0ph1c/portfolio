import NavBar from "./Components/NavBar";
import Home from "./Components/Home";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isNavVisible, setIsNavVisible] = useState(true);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(
                scrollableHeight > 0
                    ? Math.min(window.scrollY / scrollableHeight, 1)
                    : 0,
            );
        };

        updateScrollProgress();
        window.addEventListener("scroll", updateScrollProgress, { passive: true });
        window.addEventListener("resize", updateScrollProgress);

        return () => {
            window.removeEventListener("scroll", updateScrollProgress);
            window.removeEventListener("resize", updateScrollProgress);
        };
    }, []);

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

        window.addEventListener("scroll", updateNavVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateNavVisibility);
    }, []);

    const interpolateColor = (start, end) =>
        start
            .map((channel, index) =>
                Math.round(channel + (end[index] - channel) * scrollProgress)
                    .toString(16)
                    .padStart(2, "0"),
            )
            .join("");
    const topColor = interpolateColor([8, 145, 178], [8, 47, 73]);
    const bottomColor = interpolateColor([6, 182, 212], [12, 74, 110]);

    return (
        <>
            <div
                className="fixed left-0 top-0 z-50 w-full transition-transform duration-300"
                style={{
                    transform: isNavVisible ? "translateY(0)" : "translateY(-100%)",
                }}
            >
                <NavBar />
            </div>
            <main
                className="h-fit w-full pt-15 flex flex-col content-center"
                style={{
                    backgroundImage: `radial-gradient(circle, #${topColor}, #${bottomColor})`,
                }}
            >
                <section id="Home" className="flex-col md:flex-row-reverse">
                    <Home />
                </section>
                <section id="Skills" className="w-full m-0 p-0">
                    <Skills />
                </section>
                <section id="Contact">
                    <Contact />
                </section>
                <footer className="md:h-16">
                    <p
                        className="m-auto text-sm text-amber-100
                    md:text-lg"
                    >
                        Designed and crafted by{" "}
                        <u className="text-amber-400">
                            <b>Ahmed Mahmoud</b>
                        </u>
                    </p>
                </footer>
            </main>
        </>
    );
}

export default App;
