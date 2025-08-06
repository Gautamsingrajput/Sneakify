import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-white text-center py-6">
      <div className="mb-4">
        <h1 className="text-xl font-bold">Sneakify</h1>
        <p className="text-sm text-gray-400">Step into Style.</p>
      </div>
      <div className="text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Sneakify. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
