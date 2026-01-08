const Hero = () => {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center bg-black text-white px-6"
        >
            <div className="max-w-3xl text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    Hola, soy <span className="text-gray-300">Brian</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
                    Desarrollador de software en formación, con base en{" "}
                    <strong className="text-gray-200">Full Stack</strong>.
                    Creo aplicaciones web reales, aprendo de forma constante
                    y me adapto a distintos desafíos técnicos.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="#projects"
                        className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                    >
                        Ver proyectos
                    </a>

                    <a
                        href="#contact"
                        className="px-6 py-3 rounded-xl border border-gray-500 text-gray-300 font-semibold hover:bg-gray-800 hover:text-white transition"
                    >
                        Contacto
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
