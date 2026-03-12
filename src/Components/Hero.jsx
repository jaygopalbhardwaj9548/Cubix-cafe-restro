import React from "react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-black text-white">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
          alt="cafe"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Welcome to <br />
            <span className="text-yellow-400">Cubix Cafe & Restro</span>
          </h1>

          <p className="mt-4 text-gray-300 text-lg">
            Experience the perfect blend of taste, coffee and luxury ambience.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-yellow-400 text-black px-7 py-3 rounded-full font-semibold hover:bg-yellow-500 transition">
              Book a Table
            </button>

            <button className="border border-yellow-400 text-yellow-400 px-7 py-3 rounded-full hover:bg-yellow-400 hover:text-black transition">
              Explore Menu
            </button>
          </div>
        </div>

        {/* Right Image Card */}
 <div className="grid grid-cols-2 gap-4">
  <img
    src="https://images.unsplash.com/photo-1585032226651-759b368d7246"
    alt="noodles"
    className="w-full h-40 object-cover rounded-xl"
  />
  <img
    src="https://images.unsplash.com/photo-1603133872878-684f208fb84b"
    alt="momos"
    className="w-full h-40 object-cover rounded-xl"
  />
  <img
    src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
    alt="chinese food"
    className="w-full h-40 object-cover rounded-xl"
  />
  <img
    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    alt="variety food"
    className="w-full h-40 object-cover rounded-xl"
  />
</div>


      </div>
    </section>
  );
};

export default Hero;
