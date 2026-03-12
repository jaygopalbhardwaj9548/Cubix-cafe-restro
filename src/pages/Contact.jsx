import React from "react";

const Contact = () => {
  return (
    <section className="bg-black text-white py-16 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-10">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-yellow-400">
              Get in Touch
            </h3>

            <p className="text-gray-300">
              Have questions or want to book a table?  
              Feel free to contact us anytime.
            </p>

            <p className="text-gray-400">
              📍 Address: Cubix Cafe & Restaurant, Delhi, India
            </p>

            <p className="text-gray-400">
              📞 Phone: +91 9548391118
            </p>

            <p className="text-gray-400">
              ✉ Email: cubixcafe@gmail.com
            </p>
          </div>

          {/* Contact Form */}
          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-gray-900 border border-yellow-500 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-gray-900 border border-yellow-500 focus:outline-none"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 rounded-lg bg-gray-900 border border-yellow-500 focus:outline-none"
            ></textarea>

            <button
              className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-700 px-6 py-3 rounded-lg font-bold text-black hover:scale-105 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;