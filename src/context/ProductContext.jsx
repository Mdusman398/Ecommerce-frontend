import { createContext, useState, useEffect, useContext } from 'react';
import { productService } from '../services/api';

export const ProductContext = createContext();
export const useProducts = () => useContext(ProductContext);

const initialProducts = [
  { id: '1', name: 'Nike Air Max Pulse', price: 13995, category: "Men", image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800', sizes: ['UK 7', 'UK 8', 'UK 9'], description: 'Inspired by the energy of London’s music scene, the Air Max Pulse brings an underground touch to the iconic Air Max line.' },
  { id: '2', name: 'Nike Air Max 97 SE', price: 16995, category: "Men", image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800', sizes: ['UK 8', 'UK 9', 'UK 10'], description: 'Remastered with a cracked leather and soft suede, the Nike Air Max 97 SE updates an icon for more premium feel.' },
  { id: '5', name: 'Nike Air Force 1 PLT.AF.ORM', price: 8695, category: "Women", image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=800', sizes: ['UK 4', 'UK 5', 'UK 6'], description: 'Classic AF1 style gets a lift. The elegant shape and lifted midsole bring a proud, new voice to the hoops franchise.' },
  { id: '6', name: 'Nike Court Legacy Lift', price: 7495, category: "Women", image: 'https://images.unsplash.com/photo-1620138546344-7b2c0b0513b9?auto=format&fit=crop&q=80&w=800', sizes: ['UK 5', 'UK 6', 'UK 7'], description: 'Rise to the occasion in the Nike Court Legacy Lift. Its platform midsole delivers a bold statement on a classic design.' },
  { id: '10', name: 'Nike One Leak Protection', price: 3995, category: "Kids", image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800', sizes: ['UK 1', 'UK 2', 'UK 3'], description: 'Move with confidence. These shorts features an ultra-absorbent liner to help you stay focused.' }
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (category) => {
    setLoading(true);
    try {
      const data = await productService.getProducts(category);
      setProducts(data);
    } catch (error) {
      toast.error('Failed to fetch products');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (p) => {
    try {
      const newP = await productService.createProduct(p);
      setProducts([...products, newP]);
      toast.success('Product added');
    } catch (error) {
      toast.error('Failed to add product');
    }
  };

  const updateProduct = async (id, data) => {
    try {
      const updatedP = await productService.updateProduct(id, data);
      setProducts(products.map(p => p._id === id ? updatedP : p));
      toast.success('Product updated');
    } catch (error) {
      toast.error('Failed to update product');
    }
  };

  const deleteProduct = async (id) => {
    try {
      await productService.deleteProduct(id);
      setProducts(products.filter(p => p._id !== id));
      toast.success('Product deleted');
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ProductContext.Provider value={{ 
      products: filteredProducts, 
      allProducts: products,
      addProduct, 
      updateProduct, 
      deleteProduct, 
      searchTerm, 
      setSearchTerm,
      loading 
    }}>
      {children}
    </ProductContext.Provider>
  );
};
