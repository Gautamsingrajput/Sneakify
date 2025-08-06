import React, { useState, useEffect, useContext } from 'react';
import Card from './Card';
import axios from 'axios';
import { UserContext } from '../context/UserContext';
import { toast } from 'react-toastify';

const Products = () => {
  const [products, setProducts] = useState([]);
  const { setCartCount, user, setUser, isLogged } = useContext(UserContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:3000/products');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error('❌ Failed to load products');
      }
    };

    fetchData();
  }, []);

  const handleAddToCart = async (productId) => {
    const token = localStorage.getItem('token');

    if (!isLogged || !token) {
      toast.error('Please login to add to cart');
      return;
    }

    try {
      const res = await axios.post(
        'http://localhost:3000/add-to-cart',
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("here")
      const updatedUser = res.data.user;
      console.log(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setCartCount(updatedUser.cart?.length || 0);
      toast.success('🛒 Added to cart');
    } catch (err) {
      console.error('Add to cart failed:', err);
      toast.error('❌ Failed to add to cart');
    }
  };

  return (
    <div className="flex flex-wrap bg-neutral-800 justify-center gap-6 p-4">
      {products.map((product) => (
        <Card
          key={product._id}
          _id={product._id}
          image={`http://localhost:3000${product.image}`}
          name={product.name}
          price={product.price}
          onAddToCart={() => handleAddToCart(product._id)}
        />
      ))}
    </div>
  );
};

export default Products;
