import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const location = useLocation();
    const { user, login } = useAuth();

    useEffect(() => {
        if (user) {
            navigate("/", { replace: true });
        }
    }, [user, navigate]);

    const from = location.state?.from?.pathname || "/";

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = login(email, password);
        if (success) {
            navigate(from, { replace: true });
        }
    };

    return (
        <div className="max-w-[1440px] mx-auto px-4 py-20 flex flex-col items-center">
            <div className="w-full max-w-[380px] space-y-8 animate-in fade-in zoom-in-95 duration-300">
                <div className="text-center space-y-6">
                   <svg className="w-16 h-16 mx-auto" viewBox="0 0 24 24" fill="black"><path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z" /></svg>
                   <h1 className="text-3xl font-extrabold uppercase tracking-tighter leading-8">YOUR ACCOUNT FOR <br/> EVERYTHING NIKE</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        required 
                        type="email" 
                        placeholder="Email address" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:border-black outline-none transition-all placeholder:text-slate-500 font-medium"
                    />
                    <input 
                        required 
                        type="password" 
                        placeholder="Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:border-black outline-none transition-all placeholder:text-slate-500 font-medium"
                    />
                    <div className="flex justify-between items-center text-[12px] text-slate-500 font-medium py-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-4 h-4 accent-black" /> Keep me signed in
                        </label>
                        <Link to="#" className="hover:underline">Forgotten your password?</Link>
                    </div>
                    <p className="text-[12px] text-slate-500 text-center leading-relaxed">
                      By logging in, you agree to Nike's <Link to="#" className="underline">Privacy Policy</Link> and <Link to="#" className="underline">Terms of Use</Link>.
                    </p>
                    <button 
                        type="submit" 
                        className="w-full bg-black text-white py-3 font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors"
                    >
                        Sign In
                    </button>
                </form>

                <p className="text-center text-[13px] font-medium text-slate-500">
                    Not a Member? <Link to="/signup" className="text-black underline">Join Us.</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
