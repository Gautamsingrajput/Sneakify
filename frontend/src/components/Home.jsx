import React from 'react';
import show from '../assets/show.png';
import shoe1 from '../assets/img1.webp';
import shoe2 from '../assets/img2.jpg';
import shoe3 from '../assets/img3.jpg';
import shoe4 from '../assets/img4.webp';
import shoe5 from '../assets/img5.webp';
import nikeAd from '../assets/video.mp4'; // 🎥 make sure you place the video file here

const Home = () => {
  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-20 overflow-hidden">
      {/* Hero Section */}
      <div className="h-screen flex flex-col md:flex-row items-center justify-between gap-10 pt-10">
        {/* Left Content */}
        <div className="z-10 max-w-xl text-center md:text-left">
  <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
    Elevate Your Game
  </h1>
  <p className="text-gray-300 mt-4 text-lg">
    Discover the latest sneakers crafted for performance, comfort, and unmatched style — only on Sneakify.
  </p>
  <button className="mt-6 px-6 py-3 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition">
    Shop Now
  </button>
</div>


        {/* Shoe Image */}
        <div className="z-10 hidden md:flex items-center justify-center">
          <img
            src={show}
            alt="shoe"
            className="h-[40rem] transition-all duration-500 ease-in-out animate-bounce-slow glow-on-transparent"
          />
        </div>
      </div>

        <div className=" inset-0 mt-40 mb-40 bg-black bg-opacity-40 flex items-center justify-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center px-4">
            Every Step Tells a Story.
          </h2>
        </div>

      {/* 🔥 Nike Promo Video Section */}
      <div className=" w-auto rounded-xl overflow-hidden shadow-2xl my-5">
          <video
          src={nikeAd}
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-h-[600px] object-cover"
        />

      </div>

      {/* Image Gallery Section */}
      <div className="mt-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Explore the Collection</h2>
        <div className="flex gap-7 overflow-x-auto no-scrollbar pb-6">
          {[shoe1, shoe2, shoe3, shoe4, shoe5].map((img, idx) => (
            <div
              key={idx}
              className="min-w-[200px] overflow-hidden transform hover:scale-105 transition duration-300 shadow-md"
            >
              <img
                src={img}
                alt={`shoe ${idx}`}
                className="h-64 w-full object-cover bg-black"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
