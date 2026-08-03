import { useParams } from 'react-router';
import Footer from '../components/footer';
import Header from '../components/header';
import { products } from '../data/products';

function ProductDetails() {
    const { id } = useParams();
    const product = products[Number(id)];


    return (
        <main>
        <Header />
        <div className="text-white p-4  flex justify-center items-center font-sans m-7">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl w-full">
                <div className="bg-black p-20 flex flex-col justify-between space-y-6">
                    <div className="space-y-2">
                        <p className="text-sm text-gray-300">Rolex Certified Pre-Owned</p>
                        <h1 className="text-4xl font-bold tracking-tight">{product.name}</h1>
                        <p className="text-sm text-gray-300">{product.year}, {product.size}, {product.material}</p>
                        <p className="text-xs text-gray-400">{product.sku}</p>
                        <p className="text-xs text-gray-400 font-mono">Reference {product.reference}</p>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-300 bg-gray-900/50 p-2 rounded w-fit">
                        <span className="bg-white text-black px-1.5 py-0.5 rounded font-bold">0% APR</span>
                        <span>or as low as $376/mo with <strong>affirm</strong>.</span>
                        <a href="#" className="underline">See if you qualify</a>
                    </div>
                    <div className="text-2xl font-bold">
                        {product.price}
                    </div>
                    <div className="flex items-center space-x-3">
                        <button className="bg-emerald-700 hover:bg-emerald-600 text-white font-medium px-6 py-2.5 rounded-full text-sm">
                            Add to Bag
                        </button>
                        <button className="border border-gray-700 hover:border-gray-500 rounded-full p-2.5 text-gray-300">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-y-3 text-xs text-gray-300 pt-4">
                        <div className="flex items-center space-x-2">
                            <span>📞</span>
                            <span>866-971-2769</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span>✉️</span>
                            <span>Ask a Specialist</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span>📍</span>
                            <span>Find a Store</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span>🔄</span>
                            <span>Trade for this watch</span>
                        </div>
                    </div>
                    <hr className="border-gray-800" />
                    <p className="text-[11px] text-gray-400">
                        <strong className="text-white">Free delivery within 2-3 days</strong> |
                        <strong className="text-white">Free returns for 14 days</strong> |
                        <strong className="text-white">Click and Collect in US</strong>
                    </p>
                </div>
                <div className="bg-neutral-900 relative flex items-center justify-center p-8 min-h-112.5">
                    <img
                        src={product.img}
                        alt={product.name}
                        
                    />
                </div>
            </div>
            
        </div>
        <Footer />
        </main>
    );
}

export default ProductDetails;
