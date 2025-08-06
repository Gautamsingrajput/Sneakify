import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:3000/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-100 p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Your Orders</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-500">You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-8">
          {orders.map((order, index) => (
            <div key={index} className="bg-white p-6 rounded shadow">
              <h3 className="text-xl font-semibold mb-2">Order #{index + 1}</h3>
              <ul className="divide-y divide-gray-200">
                {order.items.map((item, idx) => (
                  <li key={idx} className="py-2 flex justify-between items-center">
                    <div>
                      <p className="font-medium">{item.productId.name}</p>
                      <p className="text-sm text-gray-600">₹{item.productId.price} × {item.quantity}</p>
                    </div>
                    <p className="font-semibold">
                      ₹{item.productId.price * item.quantity}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="text-right font-semibold mt-4">
                Total: ₹
                {order.items.reduce(
                  (acc, item) => acc + item.productId.price * item.quantity,
                  0
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
