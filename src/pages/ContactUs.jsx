import { Search, MapPin, HandMetal, ShoppingBag, Truck, Undo2, CreditCard } from 'lucide-react';

const ContactUs = () => {
    const topics = [
        { icon: <Truck size={24} />, title: 'Delivery', text: 'Where is my order?' },
        { icon: <Undo2 size={24} />, title: 'Returns', text: 'How do I return my order?' },
        { icon: <CreditCard size={24} />, title: 'Payment', text: 'What payment options can I use?' },
        { icon: <HandMetal size={24} />, title: 'Promotions', text: 'How do I use my promotion code?' }
    ];

    return (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12 py-12">
            <h1 className="text-3xl font-extrabold uppercase tracking-tighter mb-10 text-center">GET HELP</h1>
            
            <div className="max-w-xl mx-auto mb-16 relative group">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-black transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search for answers" 
                    className="w-full px-12 py-4 border border-slate-300 rounded-sm focus:border-black outline-none font-medium transition-all"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                {topics.map((topic, i) => (
                    <div key={i} className="p-8 border border-slate-100 rounded-sm hover:border-slate-300 transition-all cursor-pointer space-y-4">
                        <div className="text-black">{topic.icon}</div>
                        <h4 className="font-bold text-sm uppercase tracking-widest">{topic.title}</h4>
                        <p className="text-xs text-slate-500 font-medium">{topic.text}</p>
                    </div>
                ))}
            </div>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-slate-100 pt-16">
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold">CONTACT NIKE</h2>
                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="p-3 bg-slate-100 rounded-full h-fit self-start"><MapPin size={24} /></div>
                            <div>
                                <h4 className="font-bold mb-1">STORES NEAR YOU</h4>
                                <p className="text-sm text-slate-500">Find a Nike retail store near you.</p>
                                <button className="mt-2 font-bold underline hover:text-slate-600 transition-colors">Search Stores</button>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="p-3 bg-slate-100 rounded-full h-fit self-start"><ShoppingBag size={24} /></div>
                            <div>
                                <h4 className="font-bold mb-1">ORDER STATUS</h4>
                                <p className="text-sm text-slate-500">View or track your Nike orders.</p>
                                <button className="mt-2 font-bold underline hover:text-slate-600 transition-colors">Check Status</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold">STILL NEED HELP?</h2>
                    <div className="p-8 border border-slate-100 rounded-sm space-y-4">
                        <h4 className="font-bold text-sm tracking-widest">SEND US A MESSAGE</h4>
                        <p className="text-xs text-slate-500 font-medium">Have a specific question? Send us a message and we'll get back to you within 24 hours.</p>
                        <button className="w-full bg-black text-white py-3 rounded-full font-bold hover:bg-slate-800 transition-colors">Email Us</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactUs;
