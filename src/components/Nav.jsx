import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="bg-blue-700 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-wide">📘 Bangun Ruang</h1>
        <ul className="flex gap-6 text-sm md:text-base font-medium">
          <li>
            <Link
              to="/"
              className="hover:text-yellow-300 transition duration-200"
            >
              Materi
            </Link>
          </li>
          <li>
            <Link
              to="/video"
              className="hover:text-yellow-300 transition duration-200"
            >
              Video
            </Link>
          </li>
          <li>
            <Link
              to="/quiz"
              className="hover:text-yellow-300 transition duration-200"
            >
              Kuis
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
