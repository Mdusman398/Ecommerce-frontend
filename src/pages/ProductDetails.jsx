import { useContext, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { CartContext } from '../context/CartContext';
import { Heart, ShoppingBag } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
    const { id } = useParams();
    const { allProducts } = useContext(ProductContext);
    const { addToCart } = useContext(CartContext);
    const [selectedSize, setSelectedSize] = useState(null);

    const product = useMemo(() => allProducts.find(p => p.id === id), [allProducts, id]);

    const similarProducts = useMemo(() => {
        if (!product) return [];
        return allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    }, [allProducts, product]);

    if (!product) return <div className="py-20 text-center font-bold">Product not found</div>;

    const sizes = ['UK 6', 'UK 6.5', 'UK 7', 'UK 7.5', 'UK 8', 'UK 8.5', 'UK 9', 'UK 9.5', 'UK 10', 'UK 10.5', 'UK 11', 'UK 11.5'];

    return (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12 py-12">
            <div className="flex flex-col lg:flex-row gap-16">
                {/* Images */}
                <div className="lg:w-7/12 grid grid-cols-2 gap-2">
                    <div className="col-span-2 aspect-square bg-[#F6F6F6] rounded-sm overflow-hidden">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                </div>

                {/* Info */}
                <div className="lg:w-5/12 space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2 tracking-tighter">{product.name}</h1>
                        <p className="text-sm font-bold text-slate-800">{product.category}</p>
                        <div className="mt-4 text-xl font-bold">₹ {Number(product.price).toLocaleString('en-IN')}</div>
                        <p className="text-slate-400 text-sm mt-1">incl. of all taxes</p>
                        <p className="text-slate-400 text-sm">(Also includes all applicable duties)</p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm font-bold">
                            <span>Select Size</span>
                            <span className="text-slate-400">Size Guide</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {sizes.map(size => (
                                <button 
                                    key={size} 
                                    onClick={() => setSelectedSize(size)}
                                    className={`py-3 border border-slate-200 rounded-sm text-sm font-medium hover:border-black transition-colors ${selectedSize === size ? 'border-black bg-slate-50 shadow-inner' : ''}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3 pt-4">
                        <button 
                            onClick={() => addToCart(product)}
                            className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            Add to Bag
                        </button>
                        <button className="w-full border border-slate-200 py-4 rounded-full font-bold hover:border-black transition-all flex items-center justify-center gap-2 group">
                            Favourite <Heart size={20} className="group-hover:fill-current" />
                        </button>
                    </div>

                    <div className="pt-8 border-t border-slate-100 space-y-4 leading-relaxed tracking-tight">
                        <h3 className="font-bold underline cursor-pointer">More Info</h3>
                        <p className="text-slate-800">
                          {product.description}
                        </p>
                        <ul className="list-disc pl-5 text-sm space-y-2 text-slate-700">
                          <li>Colour Shown: Multi-Colour/Black/White</li>
                          <li>Style: DX3599-100</li>
                          <li>Country/Region of Origin: Vietnam</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Similar section */}
            {similarProducts.length > 0 && (
                <section className="mt-32">
                    <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {similarProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProductDetails;
