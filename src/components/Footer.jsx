import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-12 pb-6 px-4 sm:px-12 font-sans tracking-tight">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div className="flex flex-col gap-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest hover:text-slate-400 cursor-pointer">Find a Store</h4>
                    <Link to="/join-us" className="text-[10px] font-bold uppercase tracking-widest hover:text-slate-400">Become a Member</Link>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest hover:text-slate-400 cursor-pointer">Sign up for email</h4>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest hover:text-slate-400 cursor-pointer">Send us feedback</h4>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest hover:text-slate-400 cursor-pointer">Student Discounts</h4>
                </div>
                
                <div className="flex flex-col gap-3">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest">Get Help</h4>
                    <div className="flex flex-col gap-2 text-[11px] text-[#7E7E7E] font-medium">
                        <Link to="#" className="hover:text-white">Order Status</Link>
                        <Link to="#" className="hover:text-white">Delivery</Link>
                        <Link to="#" className="hover:text-white">Returns</Link>
                        <Link to="#" className="hover:text-white">Payment Options</Link>
                        <Link to="/contact-us" className="hover:text-white">Contact Us</Link>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest">About Nike</h4>
                    <div className="flex flex-col gap-2 text-[11px] text-[#7E7E7E] font-medium">
                        <Link to="#" className="hover:text-white">News</Link>
                        <Link to="#" className="hover:text-white">Careers</Link>
                        <Link to="#" className="hover:text-white">Investors</Link>
                        <Link to="#" className="hover:text-white">Sustainability</Link>
                    </div>
                </div>

                <div className="flex gap-4 justify-start md:justify-end">
                    {/* Twitter/X */}
                    <button className="bg-[#7E7E7E] p-1.5 rounded-full hover:bg-white hover:text-black transition-colors text-black">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </button>
                    {/* Facebook */}
                    <button className="bg-[#7E7E7E] p-1.5 rounded-full hover:bg-white hover:text-black transition-colors text-black">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </button>
                    {/* Youtube */}
                    <button className="bg-[#7E7E7E] p-1.5 rounded-full hover:bg-white hover:text-black transition-colors text-black">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    </button>
                    {/* Instagram */}
                    <button className="bg-[#7E7E7E] p-1.5 rounded-full hover:bg-white hover:text-black transition-colors text-black">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </button>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto pt-4 border-t border-[#252525] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex items-center gap-4 text-[10px] font-medium">
                    <div className="flex items-center gap-2">
                        <MapPin size={12} fill="white" />
                        <span>India</span>
                    </div>
                    <p className="text-[#7E7E7E]">© 2023 Nike, Inc. All Rights Reserved</p>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-[#7E7E7E] font-medium">
                    <Link to="#" className="hover:text-white">Guides</Link>
                    <Link to="#" className="hover:text-white">Terms of Sale</Link>
                    <Link to="#" className="hover:text-white">Terms of Use</Link>
                    <Link to="#" className="hover:text-white">Nike Privacy Policy</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
