const Projects = () => {
    return (
        <section
            id="projects"
            className="min-h-screen bg-gray-900 text-white px-6 py-20"
        >
            <div className="max-w-6xl mx-auto">

                <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
                    Proyectos
                </h2>

                <p className="text-gray-300 text-center mb-16 max-w-2xl mx-auto">
                    Estos son algunos de los proyectos que desarrollé para practicar
                    y aplicar conocimientos de frontend, backend y bases de datos.
                </p>

                <div className="grid gap-8 md:grid-cols-2">

                    {/* Project Card */}
                    <div className="bg-gray-800 rounded-2xl p-6 shadow-lg flex flex-col">
                        <h3 className="text-xl font-semibold mb-3">
                            GimnasioApp
                        </h3>

                        <p className="text-gray-300 mb-6 flex-grow">
                            Aplicación web para la gestión de alumnos de un gimnasio,
                            control de pagos, ingresos y vistas en tiempo real.
                        </p>

                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="px-4 py-2 rounded-lg bg-green-400 text-black font-medium hover:bg-green-300 transition"
                            >
                                Demo
                            </a>

                            <a
                                href="#"
                                className="px-4 py-2 rounded-lg border border-green-400 text-green-400 font-medium hover:bg-green-400 hover:text-black transition"
                            >
                                GitHub
                            </a>
                        </div>
                    </div>

                    {/* Project Card */}
                    <div className="bg-gray-800 rounded-2xl p-6 shadow-lg flex flex-col">
                        <h3 className="text-xl font-semibold mb-3">
                            Mascotin
                        </h3>

                        <p className="text-gray-300 mb-6 flex-grow">
                            Plataforma para identificación de mascotas mediante
                            códigos QR, con registro de datos y notificaciones.
                        </p>

                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="px-4 py-2 rounded-lg bg-green-400 text-black font-medium hover:bg-green-300 transition"
                            >
                                Demo
                            </a>

                            <a
                                href="#"
                                className="px-4 py-2 rounded-lg border border-green-400 text-green-400 font-medium hover:bg-green-400 hover:text-black transition"
                            >
                                GitHub
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Projects;
