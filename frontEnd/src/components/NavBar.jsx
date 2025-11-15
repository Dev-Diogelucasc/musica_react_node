import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <header className="bg-linear-to-r from-purple-800 via-indigo-800 to-blue-900 text-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-purple-100">
            Playlist Studio
          </p>
          <h1 className="text-2xl font-semibold mt-1">Trabalho Final Música</h1>
        </div>
        <Link
        to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-medium transition hover:bg-white/20"
        >
          Voltar ao início
        </Link>
      </div>
    </header>
  );
};

export default NavBar;
