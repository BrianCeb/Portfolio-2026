const Navbar = () => {
    return (
        <header className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur border-b border-gray-800 z-50">
            <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Logo / Nombre */}
                <span className="font-bold text-green-400 text-lg tracking-wide">
                    Brian
                </span>

                {/* Navigation */}
                <ul className="flex gap-6 text-sm text-gray-300">
                    <li>
                        <a
                            href="#home"
                            className="hover:text-green-400 transition"
                        >
                            Home
                        </a>
                    </li>
                    <li>
                        <a
                            href="#about"
                            className="hover:text-green-400 transition"
                        >
                            About
                        </a>
                    </li>
                    <li>
                        <a
                            href="#projects"
                            className="hover:text-green-400 transition"
                        >
                            Projects
                        </a>
                    </li>
                    <li>
                        <a
                            href="#contact"
                            className="hover:text-green-400 transition"
                        >
                            Contact
                        </a>
                    </li>
                </ul>

            </nav>
        </header>
    );
};

export default Navbar;
