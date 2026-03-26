import { useContext, useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

const AllProducts = () => {
    const { products, loading } = useContext(ProductContext);
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryQuery = searchParams.get('category') || 'All';
    
    const [selectedCategory, setSelectedCategory] = useState(categoryQuery);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Sync state with URL params
    useEffect(() => {
        setSelectedCategory(categoryQuery);
    }, [categoryQuery]);

    const categories = useMemo(() => {
        return ['All', 'Men', 'Women', 'Kids'];
    }, []);

    const filteredProducts = useMemo(() => {
        if (selectedCategory === 'All') return products;
        return products.filter(p => p.category === selectedCategory);
    }, [products, selectedCategory]);

    const handleCategoryChange = (cat) => {
        if (cat === 'All') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', cat);
        }
        setSearchParams(searchParams);
    };

    if (loading) return <div className="py-20 text-center font-bold">Loading products...</div>;

    return (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12 py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-xl font-bold">{selectedCategory} ({filteredProducts.length})</h1>
                <div className="flex gap-4 items-center">
                    <button 
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-slate-500"
                    >
                        {isSidebarOpen ? 'Hide Filters' : 'Show Filters'} <SlidersHorizontal size={16} />
                    </button>
                    <div className="flex items-center gap-1 text-sm font-medium hover:text-slate-500 cursor-pointer">
                        Sort By <ChevronDown size={16} />
                    </div>
                </div>
            </div>

            <div className="flex gap-10">
                {/* Sidebar */}
                {isSidebarOpen && (
                    <aside className="w-64 flex-shrink-0 hidden md:block space-y-8 animate-in slide-in-from-left duration-300">
                        <div className="space-y-4">
                            <h3 className="font-bold text-sm">Categories</h3>
                            <div className="flex flex-col gap-3 text-sm font-medium">
                                {categories.map(cat => (
                                    <button 
                                        key={cat} 
                                        onClick={() => handleCategoryChange(cat)}
                                        className={`${selectedCategory === cat ? 'text-black font-bold' : 'text-slate-500'} text-left hover:text-black transition-colors`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                            <h3 className="font-bold text-sm mb-4">Shop By Price</h3>
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 accent-black" /> Under ₹ 2,500.00
                                </label>
                                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 accent-black" /> ₹ 2,501.00 - ₹ 7,500.00
                                </label>
                            </div>
                        </div>
                    </aside>
                )}

                {/* Grid */}
                <div className="flex-grow">
                    {filteredProducts.length > 0 ? (
                        <div className={`grid grid-cols-1 sm:grid-cols-2 ${isSidebarOpen ? 'lg:grid-cols-3' : 'lg:grid-cols-4'} gap-x-4 gap-y-12 transition-all duration-300`}>
                            {filteredProducts.map(p => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center">
                            <h3 className="text-xl font-bold mb-2">No results found in {selectedCategory}</h3>
                            <button onClick={() => handleCategoryChange('All')} className="underline text-sm font-medium">Clear all filters</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AllProducts;
