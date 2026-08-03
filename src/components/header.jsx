import { useState } from "react";
import { Link } from "react-router";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <main className="bg-white text-gray-800 font-sans">

            <div className="bg-gray-100 text-xs py-2 px-4 border-b border-gray-200">
                <div className="max-w-7xl mx-auto flex justify-between items-center">

                    <div className="hidden md:flex space-x-6">
                        <a href="#" className="hover:underline">Locations</a>
                        <a href="#" className="hover:underline">Contact Us</a>
                        <a href="#" className="hover:underline">Sell & Trade</a>
                    </div>

                    <div className="flex items-center space-x-6">
                        <button className="flex items-center space-x-1 hover:text-black" type="button">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <span className="hidden sm:inline">Search</span>
                        </button>

                        <a href="#" className="hidden md:block hover:underline">Account</a>
                        <a href="#" className="hidden md:block hover:underline">Wishlist</a>

                        <a href="#" className="hover:text-black">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </a>
                    </div>

                </div>
            </div>


            <header className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between relative">
                <img src="data:image/png;base64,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" alt="Patek Philippe" className="hidden md:block h-10 lg:h-16 w-auto object-contain mt-2" />
                <img src="https://the1916company.imgix.net/logo/logo-110-years.png" alt="The 1916 Company - 110 Years" className="h-12 md:h-16 w-auto object-contain mt-2" />
                <img src="data:image/jpeg;base64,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" alt="Rolex Authorized Retailer" className="hidden md:block h-10 lg:h-16 w-auto object-contain mt-2 " />
            </header>
            <nav className="border-t border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="flex md:hidden justify-between items-center py-3">
                        <span className="text-xs uppercase font-semibold tracking-wider">Menu</span>
                        <button
                            id="menu-btn"
                            type="button"
                            className="focus:outline-none p-1"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-menu"
                            onClick={() => setMenuOpen((prev) => !prev)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>

                    <ul className="hidden md:flex justify-center space-x-8 py-3 text-sm font-medium">
                        <li><a href="#" className="hover:text-gray-500">Rolex</a></li>
                        <li><a href="#" className="hover:text-gray-500">Rolex Certified Pre-Owned</a></li>
                        <li><a href="#" className="hover:text-gray-500">Patek Philippe</a></li>
                        <li><Link to="/" className="hover:text-gray-500">
                            Watches
                        </Link></li>
                        <li><a href="#" className="hover:text-gray-500">Pre-Owned</a></li>
                        <li><a href="#" className="hover:text-gray-500">Jewelry</a></li>
                        <li><a href="#" className="hover:text-gray-500">Handbags</a></li>
                        <li><a href="#" className="hover:text-gray-500">David Yurman</a></li>
                        <li><a href="#" className="hover:text-gray-500">Journal</a></li>
                    </ul>

                    <ul
                        id="mobile-menu"
                        className={`${menuOpen ? "flex" : "hidden"} md:hidden flex-col space-y-3 pb-4 pt-2 text-sm font-medium border-t border-gray-100`}
                    >
                        <li><a href="#" className="block hover:text-gray-500">Rolex</a></li>
                        <li><a href="#" className="block hover:text-gray-500">Rolex Certified Pre-Owned</a></li>
                        <li><a href="#" className="block hover:text-gray-500">Patek Philippe</a></li>
                        <li><Link to="/" className="block hover:text-gray-500">
                            Watches
                        </Link></li>
                        <li><a href="#" className="block hover:text-gray-500">Pre-Owned</a></li>
                        <li><a href="#" className="block hover:text-gray-500">Jewelry</a></li>
                        <li><a href="#" className="block hover:text-gray-500">Handbags</a></li>
                        <li><a href="#" className="block hover:text-gray-500">David Yurman</a></li>
                        <li><a href="#" className="block hover:text-gray-500">Journal</a></li>
                    </ul>

                </div>
            </nav>

        </main>
    );
}

export default Header;