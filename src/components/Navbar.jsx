import React from "react";

const Navbar = () => {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                {/* Logo or Brand */}
                <div className="text-xl font-semibold">
                    🔐 Pass<span className="text-cyan-400">VAULT/&gt;</span>
                </div>

                {/* Navigation Links */}
                <div className="space-x-6">
                    <a href="#" className="hover:text-blue-400 transition">
                        Home
                    </a>
                    <a href="#" className="hover:text-blue-400 transition">
                        Vault
                    </a>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
