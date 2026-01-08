const Footer = () => {
    return (
        <footer className="bg-black border-t border-gray-800 py-6 mt-20">
            <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-400">
                © {new Date().getFullYear()}{" "}
                <span className="text-gray-300 font-medium">Brian</span>
                {" · "}Portfolio personal
            </div>
        </footer>
    );
};

export default Footer;
