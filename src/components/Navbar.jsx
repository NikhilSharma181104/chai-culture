import { useState } from "react";
import teaCup from "../assets/tea-cup.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="flex justify-between px-10 pt-6 pb-3 items-center relative z-50">
      <h1 className="font-sans text-xl text-royal-brown font-bold flex items-center gap-2">
        <img className="h-6 w-6" src={teaCup} alt="tea-cup" />
        Chai Culture
      </h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-6">
        {["Home", "About", "Contact"].map((item) => (
          <li
            key={item}
            className="relative font-sans font-semibold text-royal-brown cursor-pointer
                       after:content-[''] after:absolute after:left-0 after:-bottom-1
                       after:w-full after:h-[2px] after:bg-royal-brown
                       after:opacity-0 after:scale-x-0
                       after:transition-all after:duration-700 after:ease-in-out
                       after:origin-left
                       hover:after:opacity-100 hover:after:scale-x-100"
          >
            {item}
          </li>
        ))}
      </ul>

      <button
        type="submit"
        className="hidden md:block px-5 py-2 bg-royal-gold text-royal-brown font-medium rounded-lg
                   hover:bg-[#c4a030] transition-colors duration-700
                   font-sans shadow-lg shadow-royal-gold/10"
      >
        Notify Me
      </button>

      {/* Hamburger Icon */}
      <button
        className="md:hidden text-royal-brown focus:outline-none relative w-8 h-8 flex items-center justify-center p-1" // Added specific size and flexibility
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        <div className="w-full h-full relative flex flex-col items-center justify-center gap-[5px]"> {/* Custom Hamburger Construction for animation */}
          <span
            className={`h-[2.5px] w-full bg-royal-brown rounded-full transition-all duration-300 ease-in-out ${isMenuOpen ? "absolute rotate-45 top-1/2 -translate-y-1/2" : ""
              }`}
          />
          <span
            className={`h-[2.5px] w-full bg-royal-brown rounded-full transition-all duration-300 ease-in-out ${isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
          />
          <span
            // Using 70% width for the last line initially to match the previous design style, or full if preferred.
            // Previous design had: "m-7 6h7" which is shorter. Let's keep it full for a cleaner hamburger or mimic the previous.
            // The previous SVG "m-7 6h7" suggests the bottom line was shorter. Let's make the 3rd line shorter when closed.
            className={`h-[2.5px] w-full bg-royal-brown rounded-full transition-all duration-300 ease-in-out ${isMenuOpen ? "absolute -rotate-45 top-1/2 -translate-y-1/2 w-full" : "w-[60%] ml-auto"
              }`}
          />
        </div>
      </button>

      {/* Mobile Menu */}
      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 w-[95%] bg-royal-cream shadow-xl rounded-xl
                    md:hidden flex flex-col items-center overflow-hidden transition-all duration-500 ease-in-out z-40
                    ${isMenuOpen
            ? "max-h-[500px] opacity-100 py-6 border border-royal-brown/10 mt-2"
            : "max-h-0 opacity-0 py-0 border-none mt-0"
          }`}
      >
        <ul className="flex flex-col items-center space-y-4 w-full">
          {["Home", "About", "Contact"].map((item) => (
            <li
              key={item}
              className="font-sans font-semibold text-royal-brown cursor-pointer text-lg hover:text-royal-gold transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </li>
          ))}
        </ul>
        <button
          type="submit"
          className="mt-6 px-5 py-2 bg-royal-gold text-royal-brown font-medium rounded-lg
                     hover:bg-[#c4a030] transition-colors duration-700
                     font-sans shadow-lg shadow-royal-gold/10"
          onClick={() => setIsMenuOpen(false)}
        >
          Notify Me
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
