function Footer() {
    return (
        <footer className="relative bottom-0 left-0 right-0 bg-[#e2dfd7] text-gray-800 font-sans px-8 py-12 text-sm border-t border-gray-300 z-10">
            <div className="max-w-7xl mx-auto space-y-12">

                <div className="flex justify-center pb-8 border-b border-gray-300/60">
                    <img
                        src="https://the1916company.imgix.net/logo/logo-110-years.png"
                        alt="The 1916 Company - 110 Years"
                        className="h-20 w-auto object-contain"
                    />
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-8">
                    
                    <div className="w-full md:w-70 shrink-0 space-y-6">
                        <div>
                            <h3 className="font-semibold text-xs uppercase mb-2 tracking-wider text-black">Collect With Us</h3>
                            <p className="text-xs text-gray-700 mb-4 leading-relaxed">
                                Insider updates on our latest collections, invites to private events, and other personalized offerings in your inbox.
                            </p>
                            <form className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full px-3 py-2 text-xs bg-transparent border border-gray-400 placeholder-gray-600 focus:outline-none focus:border-black"
                                />
                                <button
                                    type="submit"
                                    className="bg-black text-white text-xs uppercase font-semibold px-4 py-2 hover:bg-gray-800 transition-colors"
                                >
                                    Subscribe
                                </button>
                            </form>
                        </div>

                        <div>
                            <h3 className="font-semibold text-xs uppercase mb-2 tracking-wider text-black">Region & Currency</h3>
                            <button className="flex items-center text-xs font-medium text-gray-800 hover:text-black space-x-2">
                                <img src="https://flagcdn.com/w20/us.png" alt="US Flag" className="w-4 h-auto" />
                                <span className="underline underline-offset-2">United States - USD</span>
                            </button>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-xs uppercase mb-3 tracking-wider text-black">About Us</h3>
                        <ul className="space-y-2 text-xs text-gray-700">
                            <li><a href="#" className="hover:underline">Our Story</a></li>
                            <li><a href="#" className="hover:underline">Our Team</a></li>
                            <li><a href="#" className="hover:underline">Locations</a></li>
                            <li><a href="#" className="hover:underline">Careers</a></li>
                            <li><a href="#" className="hover:underline">Press</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-xs uppercase mb-3 tracking-wider text-black">Services</h3>
                        <ul className="space-y-2 text-xs text-gray-700">
                            <li><a href="#" className="hover:underline">Sell Your Watch</a></li>
                            <li><a href="#" className="hover:underline">Trade Your Watch</a></li>
                            <li><a href="#" className="hover:underline">Jewelry Services</a></li>
                            <li><a href="#" className="hover:underline">Extended Care</a></li>
                            <li><a href="#" className="hover:underline">WonderCare</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-xs uppercase mb-3 tracking-wider text-black">Support</h3>
                        <ul className="space-y-2 text-xs text-gray-700">
                            <li><a href="#" className="hover:underline">Contact Us</a></li>
                            <li><a href="#" className="hover:underline">FAQs</a></li>
                            <li><a href="#" className="hover:underline">Shipping</a></li>
                            <li><a href="#" className="hover:underline">Returns & Exchanges</a></li>
                            <li><a href="#" className="hover:underline">Warranties & Repairs</a></li>
                        </ul>
                    </div>

                    <div className="w-full md:w-45 shrink-0 space-y-6">
                        <div>
                            <h3 className="font-semibold text-xs uppercase mb-3 tracking-wider text-black">Follow Us</h3>
                            <div className="flex space-x-3 text-gray-800">
                                <a href="#" className="hover:text-black" aria-label="Instagram">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                                </a>
                                <a href="#" className="hover:text-black" aria-label="YouTube">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                                </a>
                                <a href="#" className="hover:text-black" aria-label="Facebook">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                </a>
                                <a href="#" className="hover:text-black" aria-label="Pinterest">
                                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" /></svg>
                                </a>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs text-gray-800 mb-2">Explore Our App</h4>
                            <div className="space-y-2 w-full max-w-35">
                                <a href="#" className="block">
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                                        alt="Download on the App Store"
                                        className="w-full h-auto"
                                    />
                                </a>
                                <a href="#" className="block">
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                                        alt="Get it on Google Play"
                                        className="w-full h-auto"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="pt-8 flex flex-col items-center justify-center space-y-4 text-[11px] text-gray-700">
                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="#" className="hover:underline">Accessibility</a>
                        <a href="#" className="hover:underline">Manage Cookies</a>
                        <a href="#" className="hover:underline">Privacy Policy</a>
                        <a href="#" className="hover:underline">Terms & Conditions</a>
                        <a href="#" className="hover:underline">SiteMap</a>
                    </div>
                    <div>
                        © 2026 The 1916 Company. All Rights Reserved
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default Footer;