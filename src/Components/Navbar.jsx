import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ setSearch }) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 py-4 shadow-md">
      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-700 bg-clip-text text-transparent">
          CUBIX
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg">

          <li className="font-semibold hover:text-yellow-400">
            <Link to="/">Home</Link>
          </li>

          <li className="font-semibold hover:text-yellow-400">
            <Link to="/menu">Menu</Link>
          </li>

          <li className="font-semibold hover:text-yellow-400">
            <Link to="/about">About</Link>
          </li>

          <li className="font-semibold hover:text-yellow-400">
            <Link to="/contact">Contact</Link>
          </li>

        </ul>

        {/* Search + Button */}
        <div className="hidden md:flex items-center gap-4">

          <div className="relative">
            <input
              type="text"
              placeholder="Search food..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-40 pl-3 pr-8 py-1.5 text-sm rounded-full bg-black text-yellow-400 border border-yellow-500 focus:outline-none"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-yellow-400">
              🔍
            </span>
          </div>

          <button className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-700 px-6 py-2 rounded-xl font-bold text-white hover:scale-105 transition">
            Book Table
          </button>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 text-lg">

          <li>
            <Link to="/" className="hover:text-yellow-400">Home</Link>
          </li>

          <li>
            <Link to="/menu" className="hover:text-yellow-400">Menu</Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-yellow-400">About</Link>
          </li>

          <li>
            <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
          </li>

          <input
            type="text"
            placeholder="Search..."
            onChange={(e) => setSearch(e.target.value)}
            className="pl-4 pr-10 py-2 rounded-lg bg-black text-yellow-400 border border-yellow-500"
          />

          <button className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-700 px-4 py-2 rounded-xl font-bold text-white">
            Book Table
          </button>

        </ul>
      )}
    </nav>
  );
};

export default Navbar;