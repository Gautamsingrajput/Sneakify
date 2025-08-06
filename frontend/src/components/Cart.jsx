import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { UserContext } from '../context/UserContext';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const { setCartCount } = useContext(UserContext);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3000/cart', {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCart(res.data);

      const calculatedTotal = res.data.reduce(
        (acc, item) => acc + item.productId.price * item.quantity,
        0
      );
      setTotal(calculatedTotal);

      setCartCount(res.data.length);
    } catch (error) {
      console.error('Failed to load cart', error);
      toast.error('❌ Failed to load cart');
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3000/remove-from-cart/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success('🗑️ Removed from cart');
      fetchCart();
    } catch (err) {
      console.error('Error removing item:', err);
      toast.error('❌ Failed to remove item');
    }
  };

  const handlePlaceOrder = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:3000/place-order',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success('✅ Order placed successfully!');
      fetchCart();
    } catch (err) {
      console.error('Order error:', err);
      toast.error('❌ Failed to place order');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 p-6 md:p-12">
      <h2 className="text-4xl font-bold mb-10 text-center text-gray-800">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Your cart is currently empty.</p>
      ) : (
        <>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {cart.map((item) => (
              <div
                key={item.productId._id}
                className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:shadow-lg transition"
              >
                <img
                  src={`http://localhost:3000${item.productId.image}`}
                  alt={item.productId.name}
                  className="w-full h-48 object-contain mb-4"
                />
                <h3 className="text-xl font-semibold text-center">{item.productId.name}</h3>
                <p className="text-gray-700 mt-1">₹{item.productId.price.toLocaleString()}</p>
                <p className="text-sm text-gray-600 mt-1">Qty: {item.quantity}</p>
                <p className="text-base font-medium mt-2 text-blue-600">
                  Subtotal: ₹{(item.quantity * item.productId.price).toLocaleString()}
                </p>
                <button
                  onClick={() => handleRemove(item.productId._id)}
                  className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-6 border-t pt-8">
            <p className="text-2xl font-semibold text-gray-800">
              Total: ₹{total.toLocaleString()}
            </p>
            <button
              onClick={handlePlaceOrder}
              className="bg-black text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-neutral-800 transition"
            >
              ✅ Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
