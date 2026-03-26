import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="max-w-[1440px] mx-auto pb-20">
            {/* Top Promo Banner */}
            <div className="bg-slate-100 py-3 text-center">
                <h3 className="text-sm font-bold">Hello Nike App</h3>
                <p className="text-[12px] text-slate-600">Download the app to access everything Nike. <Link to="#" className="underline font-bold text-black">Get Your Great</Link></p>
            </div>

            {/* Hero Section (Frame 1) */}
            <section className="px-4 sm:px-12 pt-10 text-center">
                <div className="w-full aspect-[21/9] bg-slate-200 rounded-sm overflow-hidden mb-12">
                    <img 
                      src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=2000" 
                      alt="Hero" 
                      className="w-full h-full object-cover"
                    />
                </div>
                <div className="max-w-3xl mx-auto space-y-4">
                    <span className="text-sm font-bold uppercase tracking-widest">First Look</span>
                    <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tighter leading-none">Nike Air Max Pulse</h1>
                    <p className="text-sm sm:text-base text-slate-700 py-4">
                      Extreme comfort. Hyper-durable. Max volume. Push your limits with the latest in Air Max technology.
                    </p>
                    <div className="flex justify-center gap-3">
                        <Link to="/products" className="bg-black text-white px-6 py-2 rounded-full font-bold hover:bg-slate-800 transition-colors">Notify Me</Link>
                        <Link to="/products" className="bg-black text-white px-6 py-2 rounded-full font-bold hover:bg-slate-800 transition-colors">Shop Air Max</Link>
                    </div>
                </div>
            </section>

            {/* Visual Stories (Frame 2) */}
            <section className="px-4 sm:px-12 mt-20">
                <div className="flex justify-between items-end mb-6">
                    <h2 className="text-2xl font-bold">Featured</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative group cursor-pointer overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1200" 
                          alt="Men's" 
                          className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute bottom-10 left-10 text-white space-y-4">
                            <h3 className="text-2xl font-bold">Step into what feels good</h3>
                            <Link to="/products" className="inline-block bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-slate-100">Shop</Link>
                        </div>
                    </div>
                    <div className="relative group cursor-pointer overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1200" 
                          alt="Women's" 
                          className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute bottom-10 left-10 text-white space-y-4">
                            <h3 className="text-2xl font-bold">Gear Up for Greatness</h3>
                            <Link to="/products" className="inline-block bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-slate-100">Shop</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gear Up (Frame 3) */}
            <section className="px-4 sm:px-12 mt-20">
                <h2 className="text-2xl font-bold mb-6">Gear Up</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="space-y-3 group cursor-pointer">
                            <div className="aspect-square bg-slate-100 overflow-hidden rounded-sm">
                                <img 
                                  src={`https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800&sig=${i}`} 
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Nike Air Max {i}</h4>
                                <p className="text-slate-500 text-xs">Men's Running Shoe</p>
                                <span className="font-bold text-sm">₹ 13,995</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Don't Miss Section */}
            <section className="px-4 sm:px-12 mt-24">
                <h2 className="text-2xl font-bold mb-6">Don't Miss</h2>
                <div className="w-full aspect-[21/9] bg-slate-200 mb-10 overflow-hidden rounded-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=2000" 
                      alt="Promo" 
                      className="w-full h-full object-cover"
                    />
                </div>
                <div className="text-center max-w-4xl mx-auto space-y-6">
                    <h2 className="text-5xl font-extrabold uppercase tracking-tighter">FLIGHT ESSENTIALS</h2>
                    <p className="text-slate-700">Your built-to-last, all-week essentials are here.</p>
                    <Link to="/products" className="inline-block bg-black text-white px-8 py-2.5 rounded-full font-bold hover:bg-slate-800">Shop</Link>
                </div>
            </section>

            {/* Categories and Links (Replica of original Bottom section) */}
            <section className="px-4 sm:px-12 mt-28 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-slate-100 pt-16 pb-12">
                <div className="space-y-6">
                    <h4 className="font-bold">Icons</h4>
                    <ul className="space-y-4 text-slate-500 text-sm font-medium">
                        <li><Link to="/products" className="hover:text-black">Air Force 1</Link></li>
                        <li><Link to="/products" className="hover:text-black">Huarache</Link></li>
                        <li><Link to="/products" className="hover:text-black">Air Max 90</Link></li>
                        <li><Link to="/products" className="hover:text-black">Air Max 97</Link></li>
                    </ul>
                </div>
                <div className="space-y-6">
                    <h4 className="font-bold">Shoes</h4>
                    <ul className="space-y-4 text-slate-500 text-sm font-medium">
                        <li><Link to="/products" className="hover:text-black">All Shoes</Link></li>
                        <li><Link to="/products" className="hover:text-black">Custom Shoes</Link></li>
                        <li><Link to="/products" className="hover:text-black">Jordan Shoes</Link></li>
                        <li><Link to="/products" className="hover:text-black">Running Shoes</Link></li>
                    </ul>
                </div>
                <div className="space-y-6">
                    <h4 className="font-bold">Clothing</h4>
                    <ul className="space-y-4 text-slate-500 text-sm font-medium">
                        <li><Link to="/products" className="hover:text-black">All Clothing</Link></li>
                        <li><Link to="/products" className="hover:text-black">Modest Wear</Link></li>
                        <li><Link to="/products" className="hover:text-black">Hoodies & Pullovers</Link></li>
                        <li><Link to="/products" className="hover:text-black">Shirts & Tops</Link></li>
                    </ul>
                </div>
                <div className="space-y-6">
                    <h4 className="font-bold">Kids'</h4>
                    <ul className="space-y-4 text-slate-500 text-sm font-medium">
                        <li><Link to="/products" className="hover:text-black">Infant Shoes</Link></li>
                        <li><Link to="/products" className="hover:text-black">Kids' Shoes</Link></li>
                        <li><Link to="/products" className="hover:text-black">Kids' Jordan Shoes</Link></li>
                        <li><Link to="/products" className="hover:text-black">Kids' Basketball Shoes</Link></li>
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default Home;
