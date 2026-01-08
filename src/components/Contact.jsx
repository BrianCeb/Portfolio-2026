const Contact = () => {
    return (
        <section
            id="contact"
            className="min-h-screen bg-gray-900 text-white flex items-center px-6"
        >
            <div className="max-w-4xl mx-auto w-full">

                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                    Contacto
                </h2>

                <p className="text-gray-300 text-center mb-12 max-w-2xl mx-auto">
                    ¿Querés ponerte en contacto conmigo?
                    Podés escribirme para propuestas laborales, proyectos
                    o simplemente para charlar sobre desarrollo.
                </p>

                <form className="bg-gray-800 rounded-2xl p-8 shadow-lg space-y-6">
                    <div>
                        <label className="block mb-2 text-sm font-medium">
                            Nombre
                        </label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-green-400"
                            placeholder="Tu nombre"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium">
                            Email
                        </label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-green-400"
                            placeholder="tu@email.com"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium">
                            Mensaje
                        </label>
                        <textarea
                            rows="4"
                            className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:border-green-400"
                            placeholder="Escribí tu mensaje..."
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-green-400 text-black font-semibold hover:bg-green-300 transition"
                    >
                        Enviar mensaje
                    </button>
                </form>

            </div>
        </section>
    );
};

export default Contact;
