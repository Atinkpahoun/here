import React, { useState, memo } from "react";
import { Link } from "react-router-dom";
import { FaQrcode } from "react-icons/fa";




const NavBar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <nav className="doto fixed top-0 left-0 z-10 w-full bg-blue-50 py-4 px-4 md:px-10 xl:px-16 text-[#0000FF] flex justify-between items-center">
      {/* Logo */}
      <div className="flex gap-x-1 items-center text-xl lg:text-3xl">
        <FaQrcode color="blue" />
        <Link to="/" className="font-bold">
          QREasy
        </Link>
      </div>

      {/* Bouton Toggle Mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden focus:outline-none"
        aria-label="Toggle menu"
      >
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        )}
      </button>

      {/* Liens de navigation */}
      <ul
        className={`shadow-lg md:shadow-none p-4 md:p-0 absolute md:relative top-16 md:top-0 right-5 rounded md:rounded-none bg-blue-50 flex-col md:flex-row md:flex space-y-5 md:space-y-0 space-x-0 md:space-x-5 ${
          isOpen ? "flex" : "hidden"
        } md:flex`}
      >
        <li>
          <Link to="/Accueil" className="hover:underline font-semibold">
            Accueil
          </Link>
        </li>
        <li>
          <Link to="/CodeQR" className="hover:underline font-semibold">
            CodeQR
          </Link>
        </li>

      </ul>
    </nav>
  );
};

export default memo(NavBar);