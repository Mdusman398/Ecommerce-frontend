import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CartContext } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CreditCard, Truck, Landmark, Wallet } from 'lucide-react';

const Checkout = () => {
    const { cartItems, cartTotal, placeOrder } = useContext(CartContext);
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('COD');

    const [shipping, setShipping] = useState({
        address: '', city: '', zip: '', phone: ''
    });

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        
        const orderData = {
            products: cartItems.map(item => ({
                product: item._id || item.id,
                quantity: item.quantity
            })),
            paymentMethod,
            totalPrice: cartTotal
        };

        setIsProcessing(true);
        try {
            await placeOrder(orderData);
            toast.success('Order placed! Thank you for shopping with Nike.');
            navigate('/');
        } catch (error) {
            console.error(error);
        } finally {
            setIsProcessing(false);
        }
    };

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="max-w-[1200px] mx-auto px-4 sm:px-12 py-12">
            <h1 className="text-3xl font-extrabold tracking-tighter uppercase mb-12">Checkout</h1>
            
            <div className="flex flex-col lg:flex-row gap-16">
                <form onSubmit={handlePlaceOrder} className="lg:w-7/12 space-y-12">
                    {/* Shipping */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <Truck size={22} /> Shipping Information
                        </h3>
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm text-xs font-medium">
                            Logged in as: <span className="text-black font-bold">{user.email}</span>
                        </div>
                        <div className="space-y-4">
                            <input required type="text" placeholder="Address" value={shipping.address} onChange={(e) => setShipping({...shipping, address: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-sm focus:border-black outline-none font-medium transition-all" />
                            <div className="flex gap-4">
                                <input required type="text" placeholder="City" value={shipping.city} onChange={(e) => setShipping({...shipping, city: e.target.value})} className="w-1/2 px-4 py-3 border border-slate-200 rounded-sm focus:border-black outline-none font-medium transition-all" />
                                <input required type="text" placeholder="Postal Code" value={shipping.zip} onChange={(e) => setShipping({...shipping, zip: e.target.value})} className="w-1/2 px-4 py-3 border border-slate-200 rounded-sm focus:border-black outline-none font-medium transition-all" />
                            </div>
                            <input required type="tel" placeholder="Phone Number" value={shipping.phone} onChange={(e) => setShipping({...shipping, phone: e.target.value})} className="w-full px-4 py-3 border border-slate-200 rounded-sm focus:border-black outline-none font-medium transition-all" />
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="space-y-6 pt-8 border-t border-slate-100">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <CreditCard size={22} /> Payment Method
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <label className={`flex items-center justify-between p-4 border rounded-sm cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-black bg-slate-50' : 'border-slate-200 hover:border-slate-400'}`}>
                                <div className="flex items-center gap-3">
                                    <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-black" />
                                    <span className="font-bold text-sm">Cash on Delivery</span>
                                </div>
                                <Truck size={18} />
                            </label>
                            
                            <label className="flex items-center justify-between p-4 border border-slate-100 bg-slate-50 rounded-sm opacity-60 cursor-not-allowed">
                                <div className="flex items-center gap-3">
                                    <input type="radio" disabled className="accent-black" />
                                    <div className="flex flex-col">
                                        <span className="font-bold text-sm">JazzCash</span>
                                        <span className="text-[10px] text-blue-600 font-bold uppercase">Coming Soon</span>
                                    </div>
                                </div>
                                <Wallet size={18} />
                            </label>

                            <label className="flex items-center justify-between p-4 border border-slate-100 bg-slate-50 rounded-sm opacity-60 cursor-not-allowed">
                                <div className="flex items-center gap-3">
                                    <input type="radio" disabled className="accent-black" />
                                    <div className="flex flex-col">
                                        <span className="font-bold text-sm">EasyPaisa</span>
                                        <span className="text-[10px] text-blue-600 font-bold uppercase">Coming Soon</span>
                                    </div>
                                </div>
                                <Wallet size={18} />
                            </label>

                            <label className="flex items-center justify-between p-4 border border-slate-100 bg-slate-50 rounded-sm opacity-60 cursor-not-allowed">
                                <div className="flex items-center gap-3">
                                    <input type="radio" disabled className="accent-black" />
                                    <div className="flex flex-col">
                                        <span className="font-bold text-sm">Meezan Bank</span>
                                        <span className="text-[10px] text-blue-600 font-bold uppercase">Coming Soon</span>
                                    </div>
                                </div>
                                <Landmark size={18} />
                            </label>
                        </div>
                    </div>

                    <button 
                        disabled={isProcessing}
                        className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-slate-800 disabled:bg-slate-400 transition-all uppercase tracking-widest active:scale-95 shadow-lg shadow-black/10"
                    >
                        {isProcessing ? 'Processing Order...' : 'Place Order'}
                    </button>
                </form>

                {/* Summary */}
                <div className="lg:w-5/12 space-y-8 bg-slate-50 p-8 rounded-sm self-start sticky top-24">
                    <h3 className="text-xl font-bold border-b border-slate-200 pb-4">Order Summary</h3>
                    <div className="space-y-4 text-sm font-medium">
                        <div className="flex justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span>₹ {cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                            <span>Delivery/Shipping</span>
                            <span className="text-green-600">Free</span>
                        </div>
                        <div className="flex justify-between pt-4 border-t border-slate-200 text-lg font-bold text-black">
                            <span>Total</span>
                            <span>₹ {cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                    </div>

                    <div className="pt-8 space-y-6">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expected Arrival: 3-5 Business Days</p>
                        {cartItems.map(item => (
                            <div key={item.id} className="flex gap-4 animate-in fade-in duration-300">
                                <div className="w-20 h-20 bg-white rounded-sm overflow-hidden flex-shrink-0">
                                    <img src={item.image} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-grow flex flex-col justify-center gap-1">
                                    <p className="font-bold text-sm">{item.name}</p>
                                    <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                                    <p className="text-xs font-bold">₹ {item.price.toLocaleString('en-IN')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
