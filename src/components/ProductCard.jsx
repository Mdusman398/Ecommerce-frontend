import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="group cursor-pointer flex flex-col h-full">
      <Link to={`/product/${product.id}`} className="block aspect-square bg-[#F6F6F6] overflow-hidden rounded-sm mb-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
      </Link>
      <div className="flex flex-col flex-grow">
        <span className="text-orange-800 text-[13px] font-bold mb-1">Just In</span>
        <Link to={`/product/${product.id}`} className="hover:text-slate-600">
          <h3 className="font-bold text-slate-900 text-[15px]">{product.name}</h3>
        </Link>
        <p className="text-slate-500 text-[14px] flex-grow">{product.category}</p>
        <div className="mt-2 font-bold text-slate-900 text-[15px]">
          ₹ {Number(product.price).toLocaleString('en-IN')}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
