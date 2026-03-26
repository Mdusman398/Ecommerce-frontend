import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Heart, Plus, Minus } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, loading } = useContext(CartContext);
    const navigate = useNavigate();

    if (loading) return <div className="py-20 text-center font-bold font-sans">Loading your bag...</div>;

    if (cartItems.length === 0) {
        return (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-12 py-24 text-center">
                <h1 className="text-3xl font-bold mb-6">Your Bag is empty.</h1>
                <p className="text-slate-500 mb-8">Once you add something to your bag, it will appear here.</p>
                <Link to="/products" className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition-colors">Get Started</Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12 py-12 flex flex-col lg:flex-row gap-8">
            {/* Bag list */}
            <div className="lg:w-8/12 space-y-8">
                <h1 className="text-2xl font-bold">Bag</h1>
                {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 sm:gap-6 border-b border-slate-100 pb-8 animate-in fade-in duration-300">
                        <Link to={`/product/${item.id}`} className="w-24 h-24 sm:w-40 sm:h-40 bg-[#F6F6F6] rounded-sm overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </Link>
                        <div className="flex-grow flex flex-col justify-between py-1">
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <h3 className="font-bold text-[16px]">{item.name}</h3>
                                    <p className="text-slate-500 text-sm">{item.category}</p>
                                    <div className="flex items-center gap-4 text-sm text-slate-500 pt-2">
                                        <div className="flex items-center gap-3 border border-slate-200 rounded-full px-3 py-1">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="hover:text-black transition-colors"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="font-bold text-black min-w-[20px] text-center">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="hover:text-black transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="font-bold text-[16px]">₹ {(item.price * item.quantity).toLocaleString('en-IN')}</div>
                            </div>
                            <div className="flex gap-4 items-center mt-4">
                                <button className="p-2 hover:bg-slate-50 rounded-full transition-colors"><Heart size={20} /></button>
                                <button onClick={() => removeFromCart(item.id)} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400 hover:text-red-500"><Trash2 size={20} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div className="lg:w-4/12 space-y-8">
                <h2 className="text-2xl font-bold">Summary</h2>
                <div className="space-y-4 text-sm font-medium">
                    <div className="flex justify-between">
                        <span className="text-slate-800">Subtotal</span>
                        <span>₹ {cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-slate-800">Estimated Delivery & Handling</span>
                        <span className="text-green-600 font-bold">Free</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-100 pt-4 text-black font-bold text-base">
                        <span>Total</span>
                        <span>₹ {cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                </div>
                <button 
                    onClick={() => navigate('/checkout')}
                    className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-[0.98] uppercase tracking-widest text-sm"
                >
                    Checkout
                </button>
            </div>
        </div>
    );
};

export default Cart;
