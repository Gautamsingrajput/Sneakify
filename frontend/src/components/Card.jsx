import React from 'react';

const Card = ({ image, name, price, onAddToCart }) => {
  return (
<div className="bg-white rounded overflow-hidden w-72 m-4 flex flex-col transition-transform duration-200 hover:scale-105 will-change-transform">

      <img
        src={image}
        alt={name}
        className="w-full h-auto object-cover bg-gray-100 "
      />

      <div className="p-4 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-lg font-semibold text-neutral-800">{name}</h3>
          <p className="text-gray-600 mt-1 text-sm">₹{price}</p>
        </div>

        <button
          onClick={onAddToCart}
          className="mt-4 px-4 py-2 bg-black text-white rounded-md hover:ring-3 ring-green-500 transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Card;
