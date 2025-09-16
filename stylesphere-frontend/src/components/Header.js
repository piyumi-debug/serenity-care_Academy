import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown if user clicks outside of it
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="bg-black text-white p-4 flex justify-between items-center shadow-md relative z-50">
            <h1 className="text-xl font-bold">SerenityCare Academy.. 🤍</h1>

            <nav>
                <ul className="flex gap-6 text-sm relative items-center">
                    <li>
                        <NavLink to="/" className={({isActive}) => isActive ? "text-pink-400 font-semibold" : ""}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={({isActive}) => isActive ? "text-pink-400 font-semibold" : ""}>
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/shop" className={({isActive}) => isActive ? "text-pink-400 font-semibold" : ""}>
                            Pharmacy
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/login" className={({isActive}) => isActive ? "text-pink-400 font-semibold" : ""}>
                            Login
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/doctor" className="block px-4 py-2 hover:bg-gray-100">
                            Doctor Chaneling
                        </NavLink>
                    </li>

                    {/* More Dropdown - click based */}
                    <li className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setShowDropdown(prev => !prev)}
                            className="focus:outline-none hover:text-pink-400"
                        >
                            More ⬇
                        </button>

                        {showDropdown && (
                            <ul className="absolute right-0 mt-2 w-56 bg-white text-black rounded-lg shadow-lg z-50 border border-gray-200 overflow-hidden">
                                <li>
                                    <NavLink to="/articles" className="block px-4 py-2 hover:bg-gray-100">
                                        📰 Articles
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/vacancies" className="block px-4 py-2 hover:bg-gray-100">
                                        💼 Vacancies
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/mental-health-tips" className="block px-4 py-2 hover:bg-gray-100">
                                        🧠 Health Tips
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to="/contact" className="block px-4 py-2 hover:bg-gray-100">
                                        📬 Contact
                                    </NavLink>
                                </li>
                            </ul>
                        )}
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
