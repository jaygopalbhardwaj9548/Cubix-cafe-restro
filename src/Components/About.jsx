import React from "react";

function About() {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-yellow-500 mb-6">
            About Cubix Cafe
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            Welcome to <span className="text-yellow-400 font-semibold">Cubix Cafe & Retro</span>. 
            We serve freshly brewed coffee with love and passion. Our beans are carefully 
            selected and roasted to perfection to give you an amazing coffee experience.
          </p>

          <p className="text-gray-400 mb-6">
            From classic espresso to handcrafted beverages and delicious snacks, 
            our café is a place where comfort, taste, and retro vibes come together.
          </p>

          <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
            Explore Menu
          </button>
        </div>

        {/* Right Images */}
        <div className="md:w-1/2 flex gap-4 justify-end">
          
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
            alt="coffee"
            className="w-40 md:w-48 rounded-xl shadow-lg hover:scale-105 transition"
          />

          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
            alt="latte"
            className="w-40 md:w-48 rounded-xl shadow-lg hover:scale-105 transition"
          />

        </div>

      </div>
    </section>
  );
}

export default About;