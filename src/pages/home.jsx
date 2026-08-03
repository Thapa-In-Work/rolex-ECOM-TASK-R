import Footer from '../components/footer'
import Header from '../components/header'
import { Link } from 'react-router'
import { products } from '../data/products'

function Home() {
    return (
        <main className="min-h-screen bg-white">
            <Header />

            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 font-sans">

                <nav className="text-[11px] font-normal uppercase tracking-wide text-gray-500 mb-3">
                    <a href="#" className="hover:text-black transition-colors">Home</a>
                    <span className="mx-1.5 text-gray-400">/</span>
                    <span className="text-gray-500">New Watches</span>
                </nav>

                <div className="w-full mb-8">
                    <img
                        src="https://the1916company.imgix.net/cms/2024_05_Group_Shots_for_Re_brand_New_Goods_1_DESKTOP_876cd6d8a6.jpg?dpr=1&w=2319&auto=format%2Ccompress"
                        alt="Luxury watches displayed on a surface"
                        className="w-full h-auto object-cover"
                    />
                </div>

                <h1 className="text-4xl md:text-5xl font-serif text-black font-normal tracking-tight mb-4">
                    New Watches
                </h1>

                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    Discover new luxury watches from the world's most respected watchmakers. As an authorized retailer for every brand we carry, each timepiece is sourced directly from the manufacturer and backed by the original warranty. Shop online or visit one of our retail showrooms for personalized guidance and trusted expertise.{' '}
                    <a href="#" className="underline text-gray-800 font-medium hover:text-black transition-colors">
                        See All Brands
                    </a>
                </p>

            </div>
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 ">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12H18M3 6H21M9 18H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <div className="text-sm font-semibold uppercase tracking-wide text-gray-900">Filters</div>
                    </div>
                    <span className="text-xs text-gray-500">1,710 Watches</span>
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-sm font-normal text-gray-600">Sort by:</p>
                    <span className="text-sm font-semibold text-gray-900">Best Matches</span>
                </div>
            </div>




            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-10">
                {products.map((data, i) => (
                    <Link
                        key={data.ref + i}
                        to={`/products/${i}`}

                        className="w-full font-sans cursor-pointer group"
                    >
                        <div className="w-full rounded-lg overflow-hidden mb-3">
                            <img
                                src={data?.img}
                                alt={data?.alt}
                                className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        <div>
                            <span className="text-xs font-semibold text-gray-900 uppercase">
                                {data?.brand}
                            </span>
                            <h3 className="text-sm font-semibold text-gray-900 leading-tight">
                                {data?.name}
                            </h3>
                            <span className="text-xs text-gray-400 font-normal">
                                {data.ref}
                            </span>
                            <p className="text-sm font-medium text-gray-900 mt-2">
                                {data?.price}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>

            <Footer />
        </main>
    );
}

export default Home;