import { useState, useContext, useEffect } from 'react';
import { ProductContext } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, Edit3, Plus, X, Package, ShoppingCart, CheckCircle, Clock, Truck, ChevronRight } from 'lucide-react';
import { toast } from 'react-toastify';
import { orderService } from '../services/api';

const AdminDashboard = () => {
    const { products, addProduct, updateProduct, deleteProduct, loading: productsLoading } = useContext(ProductContext);
    const { user } = useAuth();
    
    const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' or 'orders'
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);
    
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '', price: '', category: 'Men', image: '', description: '', sizes: ''
    });

    const categories = ['Men', 'Women', 'Kids', 'Accessories', 'Sale'];

    useEffect(() => {
        if (activeTab === 'orders') {
            fetchOrders();
        }
    }, [activeTab]);

    const fetchOrders = async () => {
        setOrdersLoading(true);
        try {
            const data = await orderService.getAllOrders();
            setOrders(data);
        } catch (error) {
            toast.error('Failed to fetch orders');
        } finally {
            setOrdersLoading(false);
        }
    };

    const handleUpdateOrderStatus = async (orderId, status) => {
        try {
            await orderService.updateOrderStatus(orderId, status);
            setOrders(orders.map(o => o._id === orderId ? { ...o, orderStatus: status } : o));
            toast.success(`Order marked as ${status}`);
        } catch (error) {
            toast.error('Failed to update order status');
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            ...product,
            sizes: Array.isArray(product.sizes) ? product.sizes.join(', ') : (product.sizes || '')
        });
        setIsFormOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            await deleteProduct(id);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const finalData = {
            ...formData,
            price: Number(formData.price),
            sizes: formData.sizes.split(',').map(s => s.trim()).filter(s => s !== '')
        };

        if (editingProduct) {
            await updateProduct(editingProduct.id, finalData);
        } else {
            await addProduct(finalData);
        }
        setIsFormOpen(false);
        setEditingProduct(null);
        setFormData({ name: '', price: '', category: 'Men', image: '', description: '', sizes: '' });
    };

    if (productsLoading && activeTab === 'inventory') return <div className="py-20 text-center font-bold text-lg animate-pulse">Loading Inventory...</div>;

    return (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12 py-10 bg-white min-h-screen">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
                <div>
                    <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none">Admin Control</h1>
                    <div className="flex gap-2 mt-2">
                        <span className="bg-black text-white text-[10px] px-2 py-0.5 font-bold uppercase tracking-widest">Active Session</span>
                        <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest font-mono">ID: {user?._id?.slice(-6)}</span>
                    </div>
                </div>
                
                <div className="flex bg-slate-100 p-1 rounded-full w-full md:w-auto self-stretch md:self-auto">
                    <button 
                        onClick={() => setActiveTab('inventory')}
                        className={`flex-1 md:flex-none px-8 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${activeTab === 'inventory' ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-black'}`}
                    >
                        <Package size={16} /> Inventory
                    </button>
                    <button 
                        onClick={() => setActiveTab('orders')}
                        className={`flex-1 md:flex-none px-8 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${activeTab === 'orders' ? 'bg-white text-black shadow-sm' : 'text-slate-500 hover:text-black'}`}
                    >
                        <ShoppingCart size={16} /> Orders
                    </button>
                </div>
            </div>

            {/* Inventory View */}
            {activeTab === 'inventory' && (
                <div className="animate-in fade-in duration-500">
                    <div className="flex justify-between items-center mb-8 bg-slate-50 p-6 rounded-sm border border-slate-100">
                        <div>
                            <p className="text-sm font-bold text-black">{products.length} Products in Catalog</p>
                            <p className="text-[11px] text-slate-500 font-medium">All categories managed</p>
                        </div>
                        <button 
                            onClick={() => {
                                setEditingProduct(null);
                                setFormData({ name: '', price: '', category: 'Men', image: '', description: '', sizes: '' });
                                setIsFormOpen(true);
                            }}
                            className="bg-black text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-black/10 text-xs uppercase tracking-widest"
                        >
                            <Plus size={18} /> Add New Item
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map(p => (
                            <div key={p.id} className="group bg-white border border-slate-100 p-4 rounded-sm hover:shadow-2xl transition-all flex flex-col relative overflow-hidden">
                                <div className="aspect-square mb-5 overflow-hidden rounded-sm bg-slate-50 relative">
                                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                    <div className="absolute top-2 right-2 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                                        <button onClick={() => handleEdit(p)} className="p-3 bg-white rounded-full shadow-xl text-slate-600 hover:text-black hover:scale-110 transition-all"><Edit3 size={18} /></button>
                                        <button onClick={() => handleDelete(p.id)} className="p-3 bg-white rounded-full shadow-xl text-red-500 hover:bg-red-50 hover:scale-110 transition-all"><Trash2 size={18} /></button>
                                    </div>
                                    <span className="absolute bottom-2 left-2 bg-black/80 text-white text-[10px] px-3 py-1 font-bold uppercase tracking-widest backdrop-blur-sm">{p.category}</span>
                                </div>
                                <h3 className="font-extrabold text-[15px] mb-1 group-hover:text-slate-600 transition-colors truncate uppercase italic tracking-tighter">{p.name}</h3>
                                <p className="text-xs text-slate-400 font-medium line-clamp-2 mb-4 h-8">{p.description}</p>
                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {Array.isArray(p.sizes) && p.sizes.map(s => (
                                        <span key={s} className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full text-slate-600 font-bold">{s}</span>
                                    ))}
                                </div>
                                <p className="font-black text-xl text-black border-t border-slate-50 pt-3">₹ {Number(p.price).toLocaleString('en-IN')}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Orders View */}
            {activeTab === 'orders' && (
                <div className="animate-in slide-in-from-bottom duration-500">
                    {ordersLoading ? (
                        <div className="py-20 text-center font-bold text-slate-400 animate-pulse uppercase italic">Fetching global orders...</div>
                    ) : orders.length === 0 ? (
                        <div className="py-20 text-center bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
                            <Package className="mx-auto mb-4 text-slate-300" size={48} />
                            <p className="font-bold text-slate-500 uppercase italic">No orders currently in queue</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {orders.reverse().map(order => (
                                <div key={order._id} className="bg-white border border-slate-100 rounded-sm overflow-hidden hover:shadow-xl transition-all">
                                    <div className="bg-slate-50 px-6 py-4 flex flex-wrap justify-between items-center gap-4 border-b border-slate-100">
                                        <div className="flex items-center gap-6">
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Order ID</p>
                                                <p className="text-sm font-mono font-bold">#{order._id.slice(-8).toUpperCase()}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Customer</p>
                                                <p className="text-sm font-bold">{order.user?.name || 'Guest'}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Amount</p>
                                                <p className="text-sm font-black italic">₹ {order.totalPrice.toLocaleString('en-IN')}</p>
                                            </div>
                                            <div className="hidden sm:block">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Payment</p>
                                                <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded-sm font-bold uppercase">{order.paymentMethod}</span>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-3">
                                            <select 
                                                value={order.orderStatus} 
                                                onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                                                className={`text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border-none focus:ring-2 focus:ring-black outline-none cursor-pointer
                                                    ${order.orderStatus === 'Delivered' ? 'bg-green-100 text-green-700' : 
                                                      order.orderStatus === 'Shipped' ? 'bg-blue-100 text-blue-700' : 
                                                      order.orderStatus === 'Processing' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-700'}`}
                                            >
                                                <option value="Processing">Processing</option>
                                                <option value="Shipped">Shipped</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                            <button className="p-2 hover:bg-slate-200 rounded-full transition-colors"><ChevronRight size={18} /></button>
                                        </div>
                                    </div>
                                    
                                    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Ordered Items</p>
                                            {order.products.map((item, idx) => (
                                                <div key={idx} className="flex gap-4 items-center">
                                                    <div className="w-12 h-12 bg-slate-50 flex-shrink-0 rounded-sm overflow-hidden">
                                                        <img src={item.product?.image} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="flex-grow">
                                                        <p className="text-sm font-bold truncate">{item.product?.title || 'Unknown Product'}</p>
                                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">Qty: {item.quantity} × ₹ {item.product?.price?.toLocaleString('en-IN')}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="space-y-4 p-4 bg-slate-50/50 rounded-sm border border-slate-50">
                                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Shipping Summary</p>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-3 text-slate-700">
                                                    <Truck size={14} />
                                                    <p className="text-xs font-medium italic">Standard 3-5 Day Delivery</p>
                                                </div>
                                                <div className="flex items-start gap-3 text-slate-700">
                                                    <Package size={14} className="mt-0.5" />
                                                    <div>
                                                        <p className="text-xs font-bold uppercase tracking-tight">Delivery Hash</p>
                                                        <p className="text-[10px] font-mono text-slate-500">{order._id}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Modal Form */}
            {isFormOpen && (
                <div className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4 backdrop-blur-xl animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-xl p-10 rounded-none shadow-2xl overflow-y-auto max-h-[90vh] relative border-4 border-black">
                        <div className="flex justify-between items-start mb-10">
                            <div>
                                <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none">{editingProduct ? 'Update Item' : 'Create Entry'}</h2>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Inventory Management Protocol</p>
                            </div>
                            <button onClick={() => setIsFormOpen(false)} className="p-3 bg-black text-white hover:bg-slate-800 transition-colors rounded-none"><X size={24} /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase text-black tracking-widest">Model Name</label>
                                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. NIKE AIR MAX SC" className="w-full px-5 py-4 border-2 border-slate-100 rounded-none focus:border-black outline-none font-bold text-sm transition-all bg-slate-50 focus:bg-white" />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-black uppercase text-black tracking-widest">Price (INR)</label>
                                    <input required type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full px-5 py-4 border-2 border-slate-100 rounded-none focus:border-black outline-none font-bold text-sm transition-all bg-slate-50 focus:bg-white" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-black uppercase text-black tracking-widest">Category</label>
                                    <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-5 py-4 border-2 border-slate-100 rounded-none focus:border-black outline-none font-bold text-sm transition-all bg-slate-50 focus:bg-white appearance-none cursor-pointer">
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase text-black tracking-widest">Size Grid (Comma Separated)</label>
                                <input required type="text" placeholder="UK 7, UK 8, UK 9, UK 10" value={formData.sizes} onChange={(e) => setFormData({...formData, sizes: e.target.value})} className="w-full px-5 py-4 border-2 border-slate-100 rounded-none focus:border-black outline-none font-bold text-sm transition-all bg-slate-50 focus:bg-white" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase text-black tracking-widest">Media URL</label>
                                <input required type="url" placeholder="https://..." value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} className="w-full px-5 py-4 border-2 border-slate-100 rounded-none focus:border-black outline-none font-bold text-sm transition-all bg-slate-50 focus:bg-white" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[11px] font-black uppercase text-black tracking-widest">Product Intel</label>
                                <textarea required rows="4" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Technical specifications and feature set..." className="w-full px-5 py-4 border-2 border-slate-100 rounded-none focus:border-black outline-none font-bold text-sm transition-all bg-slate-50 focus:bg-white resize-none"></textarea>
                            </div>

                            <button className="w-full bg-black text-white py-6 font-black uppercase tracking-[0.3em] hover:bg-slate-900 transition-all active:scale-[0.98] shadow-2xl text-sm">
                                {editingProduct ? 'Push Update' : 'Initialize Product'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
