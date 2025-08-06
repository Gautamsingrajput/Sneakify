import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 px-6 py-16 flex flex-col items-center text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-black">
        Contact Us
      </h1>
      <p className="text-gray-600 mb-10 max-w-2xl text-base sm:text-lg">
        Have questions or need support? Fill out the form below and we’ll get back to you shortly.
      </p>

      <form className="w-full max-w-lg space-y-6 bg-white shadow-xl rounded-xl p-8">
        <div className="flex flex-col items-start">
          <label className="text-sm font-medium text-gray-700 mb-1">Your Name</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black transition-all"
          />
        </div>

        <div className="flex flex-col items-start">
          <label className="text-sm font-medium text-gray-700 mb-1">Your Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black transition-all"
          />
        </div>

        <div className="flex flex-col items-start">
          <label className="text-sm font-medium text-gray-700 mb-1">Your Message</label>
          <textarea
            placeholder="Type your message..."
            rows="5"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-md text-sm font-semibold hover:bg-gray-900 transition-all"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
