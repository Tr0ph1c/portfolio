import NavBar from "./Components/NavBar";
import Home from "./Components/Home";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";
import "./App.css";
import useScrollProgress from "./Hooks/useScrollProgress";
import useNavVisibility from "./Hooks/useNavVisibility";
import useSectionFade from "./Hooks/useSectionFade";

function App() {
    const scrollProgress = useScrollProgress();
    const isNavVisible = useNavVisibility();
    useSectionFade();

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
                <section id="Home" className="opacity-0 flex-col md:flex-row-reverse">
                    <Home />
                </section>
                <section id="Skills" className="opacity-0 w-full m-0 p-0">
                    <Skills />
                </section>
                <section id="Contact" className="opacity-0">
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
