import { Link } from 'react-router-dom';

const JoinUs = () => {
    return (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12 py-16 text-center">
            <div className="max-w-3xl mx-auto space-y-12">
                <svg className="w-16 h-16 mx-auto" viewBox="0 0 24 24" fill="black"><path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z" /></svg>
                <div className="space-y-4">
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tighter uppercase leading-none">BECOME A NIKE MEMBER</h1>
                    <p className="text-lg text-slate-600 font-medium">Join us for the best of Nike, inspiration and community.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-100 border border-slate-100 rounded-sm overflow-hidden">
                    <div className="bg-white p-10 space-y-4">
                        <h3 className="text-xl font-bold uppercase tracking-widest">Exclusive Products</h3>
                        <p className="text-sm text-slate-500 font-medium">Shop Member-only styles and early access to the newest releases.</p>
                    </div>
                    <div className="bg-white p-10 space-y-4">
                        <h3 className="text-xl font-bold uppercase tracking-widest">Rewards for Performance</h3>
                        <p className="text-sm text-slate-500 font-medium">Get athlete-exclusive offers and a special Birthday Reward.</p>
                    </div>
                    <div className="bg-white p-10 space-y-4">
                        <h3 className="text-xl font-bold uppercase tracking-widest">Free Shipping</h3>
                        <p className="text-sm text-slate-500 font-medium">Members get free shipping on all orders, no minimum required.</p>
                    </div>
                    <div className="bg-white p-10 space-y-4">
                        <h3 className="text-xl font-bold uppercase tracking-widest">Special Events</h3>
                        <p className="text-sm text-slate-500 font-medium">Connect with your community through exclusive workouts and live events.</p>
                    </div>
                </div>

                <div className="space-y-6 pt-10">
                    <Link to="/signup" className="inline-block bg-black text-white px-12 py-4 rounded-full font-bold hover:bg-slate-800 transition-all active:scale-95 uppercase tracking-widest">Join Us Now</Link>
                    <p className="text-sm font-medium text-slate-500">Already a Member? <Link to="/login" className="text-black underline">Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

export default JoinUs;
