import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: ''
    });
    const { user, signup } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/", { replace: true });
        }
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await signup(formData);
        if (success) {
            navigate("/");
        }
    };

    return (
        <div className="max-w-[1440px] mx-auto px-4 py-20 flex flex-col items-center">
            <div className="w-full max-w-[380px] space-y-8 animate-in fade-in zoom-in-95 duration-300">
                <div className="text-center space-y-6">
                   <svg className="w-16 h-16 mx-auto" viewBox="0 0 24 24" fill="black"><path d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z" /></svg>
                   <h1 className="text-3xl font-extrabold uppercase tracking-tighter leading-8">BECOME A NIKE MEMBER</h1>
                   <p className="text-[14px] text-slate-500 leading-relaxed font-medium">
                     Create your Nike Member profile and get first access to the very best of Nike products, inspiration and community.
                   </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input required type="email" name="email" placeholder="Email address" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:border-black outline-none transition-all placeholder:text-slate-500 font-medium" />
                    <input required type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:border-black outline-none transition-all placeholder:text-slate-500 font-medium" />
                    <input required type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:border-black outline-none transition-all placeholder:text-slate-500 font-medium" />
                    <input required type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:border-black outline-none transition-all placeholder:text-slate-500 font-medium" />
                    <input type="date" name="dateOfBirth" placeholder="Date of Birth" value={formData.dateOfBirth} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:border-black outline-none transition-all text-slate-500 font-medium" />
                    <p className="text-[11px] text-slate-400 text-center">Get a Nike Member Reward every year on your Birthday.</p>
                    
                    <div className="flex gap-2 text-sm font-medium">
                        <button type="button" onClick={() => setFormData({...formData, gender: 'Male'})} className={`flex-1 py-3 border border-slate-200 rounded-sm ${formData.gender === 'Male' ? 'border-black bg-slate-50' : ''}`}>Male</button>
                        <button type="button" onClick={() => setFormData({...formData, gender: 'Female'})} className={`flex-1 py-3 border border-slate-200 rounded-sm ${formData.gender === 'Female' ? 'border-black bg-slate-50' : ''}`}>Female</button>
                    </div>

                    <div className="flex items-start gap-3 text-[12px] text-slate-500 font-medium pt-2">
                        <input type="checkbox" required className="w-5 h-5 accent-black shrink-0 mt-0.5" />
                        <span>Sign up for emails to get updates from Nike on products, offers and Member benefits.</span>
                    </div>

                    <p className="text-[12px] text-slate-500 text-center leading-relaxed py-2">
                      By creating an account, you agree to Nike's <Link to="#" className="underline">Privacy Policy</Link> and <Link to="#" className="underline">Terms of Use</Link>.
                    </p>
                    
                    <button type="submit" className="w-full bg-black text-white py-3 font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors">JOIN US</button>
                </form>

                <p className="text-center text-[13px] font-medium text-slate-500">
                    Already a Member? <Link to="/login" className="text-black underline">Sign In.</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
