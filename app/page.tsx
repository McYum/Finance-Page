import Image from "next/image";
import { Playfair_Display, Questrial } from "next/font/google";
import localFont from "next/font/local";

const playfairDisplay = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-playfair",
});

const questrial = Questrial({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-questrial",
});

const porterSansBlock = localFont({
    src: [
        {
            path: "../public/fonts/PorterSansBlock-Regular.ttf",
            weight: "400",
        },
    ],
    variable: "--font-porter-sans-block",
});

export default function Home() {
    return (
        <main className={`flex flex-col items-center font-sans ${playfairDisplay.variable} ${questrial.variable} ${porterSansBlock.variable}`} style={{ backgroundColor: "#FCFCFC", color: "#1A1A1A" }}>
            <header className="w-full flex items-center px-4 sm:px-6 lg:px-8 py-6 border-b border-gray-200" style={{ backgroundColor: "#FCFCFC" }}>
                <div className="relative w-[48px] h-[48px]">
                    <Image
                        src="/images/logo.svg"
                        alt="Logo"
                        fill
                        className="object-contain"
                    />
                </div>
                <nav className="flex space-x-6 ml-10">
                    <a href="#" className="hover:text-gray-500" style={{ color: "#1A1A1A" }}>Sektion 1</a>
                    <a href="#" className="hover:text-gray-500" style={{ color: "#1A1A1A" }}>Sektion 2</a>
                    <a href="#" className="hover:text-gray-500" style={{ color: "#1A1A1A" }}>Sektion 3</a>
                    <a href="#" className="hover:text-gray-500" style={{ color: "#1A1A1A" }}>Sektion 4</a>
                </nav>
            </header>

            <section className="relative w-full py-1 overflow-hidden" style={{ backgroundColor: "#FCFCFC" }}>
                <div className="relative w-full h-[440px] lg:h-[880px]">
                    <Image
                        src="/images/coffee.png"
                        alt="Coffee"
                        fill
                        className="object-contain object-right z-0"
                    />
                    <div className="relative z-10 flex items-start pt-12 lg:pt-24 h-full pl-4 sm:pl-6 lg:pl-16">
                        <div className="max-w-7xl">
                            <p className="uppercase text-base tracking-wider text-gray-700 mb-4">Investieren mit
                                Strategie</p>
                            <h1 className="text-4xl lg:text-8xl font-bold leading-tight mb-8"
                                style={{fontFamily: "var(--font-playfair)", color: "#1A1A1A"}}>
                                <span className="whitespace-nowrap">Ist dir dein täglicher Coffee</span><br/>
                                <span className="whitespace-nowrap">To Go</span> <br/>
                                <span>100.000 € wert?</span>
                            </h1>
                            <button
                                className="bg-transparent border-2 px-8 py-4 rounded-md hover:bg-gray-200 transition text-lg"
                                style={{ color: "#1A1A1A", borderColor: "#1A1A1A" }}>Beginne
                                deine Reise
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-40" style={{ backgroundColor: "#FCFCFC" }}>
                <div className="w-full flex flex-col items-center text-center">
                    <h2 className="italic mb-2 text-3xl md:text-4xl" style={{ fontFamily: "var(--font-playfair)", fontWeight: "500", color: "#1A1A1A" }}>Glaubst du, hast nicht genug Geld,</h2>
                    <h3 className="font-extrabold mb-6 text-4xl md:text-5xl" style={{ fontFamily: "var(--font-porter-sans-block)", color: "#1A1A1A" }}>um sinnvoll zu investieren?</h3>
                    <p className="text-xl md:text-2xl text-gray-500 max-w-md mb-8" style={{ fontFamily: "var(--font-questrial)" }}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
                    </p>
                    <button className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-800 transition">Erfahre mehr</button>
                </div>
            </section>

            <section className="w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-40" style={{ backgroundColor: "#FCFCFC" }}>
                <div className="w-full flex flex-col md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/2 min-w-0">
                        <h2 className="mb-4 text-3xl md:text-4xl" style={{ fontFamily: "var(--font-playfair)", fontWeight: "500", fontStyle: "italic", color: "#1A1A1A" }}>So wird aus deinem Kaffee</h2>
                        <h3 className="font-extrabold mb-6 text-6xl md:text-8xl break-words" style={{ fontFamily: "var(--font-porter-sans-block)", color: "#1A1A1A" }}>Kapital</h3>
                        <p className="text-xl md:text-2xl text-gray-600 mb-6" style={{ fontFamily: "var(--font-questrial)", color: "#1A1A1A" }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        <button className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition">Erfahre mehr</button>
                    </div>
                    <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                        <div className="w-[280px] lg:w-[800px]">
                            <Image
                                src="/images/coins.png"
                                alt="Coins"
                                width={400}
                                height={400}
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-40" style={{ backgroundColor: "#FCFCFC" }}>
                <div className="w-full flex flex-col-reverse md:flex-row items-center gap-8">
                    <div className="w-full md:w-1/2 flex justify-center md:justify-start">
                        <div className="w-[280px] lg:w-[800px]">
                            <Image
                                src="/images/piggy.png"
                                alt="Piggybank"
                                width={400}
                                height={400}
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </div>
                    <div className="w-full md:w-5/2 min-w-0">
                        <h2 className="mb-4 text-3xl md:text-4xl" style={{
                            fontFamily: "var(--font-playfair)",
                            fontWeight: "500",
                            fontStyle: "italic",
                            color: "#1A1A1A"
                        }}>3€ täglich für deinen</h2>
                        <h3 className="font-extrabold mb-6 text-6xl md:text-7xl break-words"
                            style={{fontFamily: "var(--font-porter-sans-block)", color: "#1A1A1A"}}>KAFFEE Sparen</h3>
                        <p className="text-xl md:text-2xl text-gray-600 mb-6"
                           style={{fontFamily: "var(--font-questrial)", color: "#1A1A1A"}}>Lorem ipsum dolor sit amet,
                            consectetur adipiscing elit.</p>
                        <button
                            className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition">Erfahre
                            mehr
                        </button>
                    </div>
                </div>
            </section>

            <section className="w-full flex justify-center items-center px-4 sm:px-6 lg:px-8 py-40"
                     style={{backgroundColor: "#FCFCFC"}}>
                <div className="relative text-center lg:text-left">
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl" style={{
                            fontFamily: "var(--font-playfair)",
                            fontWeight: "500",
                            fontStyle: "italic",
                            color: "#1A1A1A"
                        }}>
                            Fange schon
                        </h2>
                        <h3 className="text-6xl md:text-7xl lg:text-8xl" style={{
                            fontFamily: "var(--font-porter-sans-block)",
                            fontWeight: "900",
                            lineHeight: "1",
                            color: "#1A1A1A"
                        }}>
                            HEUTE AN!
                        </h3>
                    </div>
                    <div className="absolute z-0 top-[45%] left-[60%] translate-x-[-38%] translate-y-[-110px] w-[256px] md:w-[320px] lg:w-[324px]">
                        <Image
                            src="/images/act_now.jpg"
                            alt="Act Now"
                            width={350}
                            height={150}
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>
            </section>

            <section className="w-full py-40" style={{ backgroundColor: "#FCFCFC" }}>
                <div className="w-full">
                    <div className="flex flex-col md:flex-row justify-stretch mb-10">
                        <div className="flex-1 flex flex-col items-center text-center p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200">
                            <div className="relative w-[64px] h-[64px] mb-4">
                                <Image
                                    src="/images/sparplan-icon.png"
                                    alt="Sparplan Icon"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <h4 className="font-bold mb-2" style={{ color: "#1A1A1A" }}>Sparplan</h4>
                            <p className="text-gray-500">Finde den Sparplan, der zu dir passt.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center text-center p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200">
                            <div className="relative w-[64px] h-[64px] mb-4">
                                <Image
                                    src="/images/start-icon.png"
                                    alt="Fang An Icon"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <h4 className="font-bold mb-2" style={{ color: "#1A1A1A" }}>Fange jetzt an!</h4>
                            <p className="text-gray-500">Jeder weitere verschobene Tag kostet dich Rendite.</p>
                        </div>
                        <div className="flex-1 flex flex-col items-center text-center p-6 md:p-8">
                            <div className="relative w-[80px] h-[80px] mb-4">
                                <Image
                                    src="/images/consistency-icon.png"
                                    alt="Bleib Dran Icon"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <h4 className="font-bold mb-2" style={{ color: "#1A1A1A" }}>Bleib dran!</h4>
                            <p className="text-gray-500">Nutze den Zinseszins-Effekt für dich!</p>
                        </div>
                    </div>
                    <div className="text-center px-4 sm:px-6 lg:px-8">
                        <button className="bg-black hover:bg-gray-800 text-white font-semibold py-3 px-10 rounded-full transition">
                            Anfangen
                        </button>
                    </div>
                </div>
            </section>

            <footer className="bg-black text-gray-300 text-center py-6 w-full text-sm">
                <p>© 2025 Skibidi Gyattington. All rights reserved.</p>
                <div className="mt-2 space-x-4">
                    <a href="#" className="hover:underline">Rechtliches</a>
                    <a href="#" className="hover:underline">Privatsphäre</a>
                    <a href="#" className="hover:underline">Barrierefreiheit</a>
                </div>
            </footer>
        </main>
    );
}