const About = () => {
    return (
        <section
            id="about"
            className="min-h-screen bg-gray-100 text-gray-800 flex items-center px-6"
        >
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Texto */}
                <div>
                    <h2 className="text-3xl font-bold mb-6">
                        Sobre mí
                    </h2>

                    <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                        Soy estudiante de programación enfocado en el desarrollo
                        de aplicaciones web modernas. Me interesa entender cómo
                        funcionan las cosas por dentro, escribir código claro
                        y construir soluciones reales.
                    </p>

                    <p className="text-lg text-gray-600 leading-relaxed">
                        Actualmente trabajo con tecnologías como{" "}
                        <strong className="text-gray-800">JavaScript, React y Node.js</strong>,
                        y sigo aprendiendo backend, bases de datos y buenas prácticas
                        de desarrollo.
                    </p>
                </div>

                {/* Bloque visual / info rápida */}
                <div className="bg-white rounded-2xl shadow-md p-8">
                    <ul className="space-y-4 text-gray-700">
                        <li>
                            <strong>Rol:</strong> Full Stack Developer Jr
                        </li>
                        <li>
                            <strong>Stack principal:</strong> React, Node.js, MongoDB
                        </li>
                        <li>
                            <strong>Objetivo:</strong> Primer puesto como desarrollador
                        </li>
                    </ul>
                </div>

            </div>
        </section>
    );
};

export default About;
